"use client"

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { ExerciseDemo } from "@/components/features/ExerciseDemo";
import { Info } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Plus, Save, Clock, Trash2, CheckCircle2 } from "lucide-react";
import { Exercise, Set, Workout } from "@/lib/types";
import { saveWorkout } from "@/lib/storage";
import { SmartRestTimer } from "@/components/features/SmartRestTimer";
import { ExerciseSelector } from "@/components/features/ExerciseSelector";

export default function WorkoutLogger() {
    const router = useRouter();
    const [exercises, setExercises] = useState<Exercise[]>([]);
    const [workoutName, setWorkoutName] = useState("Daily Grind");
    const [startTime] = useState<number>(Date.now());
    const [newExerciseName, setNewExerciseName] = useState("");
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [isTimerOpen, setIsTimerOpen] = useState(false);

    // Add a new exercise to the list
    const addExercise = () => {
        if (!newExerciseName.trim()) return;
        const newExercise: Exercise = {
            id: crypto.randomUUID(),
            name: newExerciseName,
            sets: [
                { id: crypto.randomUUID(), reps: 0, weight: 0, completed: false }
            ]
        };
        setExercises([...exercises, newExercise]);
        setNewExerciseName("");
        setIsSheetOpen(false);
    };

    // Update a specific set
    const updateSet = (exerciseId: string, setId: string, field: keyof Set, value: number | boolean) => {
        setExercises(exercises.map(ex => {
            if (ex.id === exerciseId) {
                return {
                    ...ex,
                    sets: ex.sets.map(s => s.id === setId ? { ...s, [field]: value } : s)
                };
            }
            return ex;
        }));

        // Trigger Timer if marking as complete
        if (field === 'completed' && value === true) {
            setIsTimerOpen(true);
        }
    };

    // Add a set to an exercise
    const addSet = (exerciseId: string) => {
        setExercises(exercises.map(ex => {
            if (ex.id === exerciseId) {
                // Copy functionality from previous set if exists
                const lastSet = ex.sets[ex.sets.length - 1];
                return {
                    ...ex,
                    sets: [...ex.sets, {
                        id: crypto.randomUUID(),
                        reps: lastSet ? lastSet.reps : 0,
                        weight: lastSet ? lastSet.weight : 0,
                        completed: false
                    }]
                };
            }
            return ex;
        }));
    };

    // Remove a set from an exercise
    const removeSet = (exerciseId: string, setId: string) => {
        setExercises(exercises.map(ex => {
            if (ex.id === exerciseId) {
                return {
                    ...ex,
                    sets: ex.sets.filter(s => s.id !== setId)
                }
            }
            return ex
        }))
    }


    // Finish Workout
    const finishWorkout = () => {
        if (exercises.length === 0) return;

        const durationSeconds = Math.floor((Date.now() - startTime) / 1000);
        const workout: Workout = {
            id: crypto.randomUUID(),
            date: new Date().toISOString(),
            name: workoutName,
            exercises,
            durationSeconds
        };

        saveWorkout(workout);
        router.push("/");
    };

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const formatTime = (seconds: number) => {
        // Just a placeholder since this is static, but usually we would use a timer hook
        return "00:00";
    };

    return (
        <div className="p-4 space-y-6 pb-24">
            <SmartRestTimer isOpen={isTimerOpen} onClose={() => setIsTimerOpen(false)} />

            <header className="flex justify-between items-center sticky top-0 bg-background/95 backdrop-blur z-10 py-2">
                <div className="flex-1">
                    <Input
                        value={workoutName}
                        onChange={(e) => setWorkoutName(e.target.value)}
                        className="text-xl font-bold border-none px-0 h-auto focus-visible:ring-0 bg-transparent"
                    />
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" /> In Progress
                    </div>
                </div>
                <Button onClick={finishWorkout} disabled={exercises.length === 0}>
                    <Save className="w-4 h-4 mr-2" /> Finish
                </Button>
            </header>





            {exercises.length === 0 ? (
                <div className="text-center py-20 text-muted-foreground">
                    <p>No exercises yet.</p>
                    <p className="text-sm">Add one to get started!</p>
                </div>
            ) : (
                <div className="space-y-6">
                    <AnimatePresence mode="popLayout">
                        {exercises.map((exercise) => (
                            <motion.div
                                key={exercise.id}
                                layout
                                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, x: -100, scale: 0.9 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Card className="border-border">




                                    <CardHeader className="py-3 bg-muted/30 flex flex-row items-center justify-between space-y-0">
                                        <CardTitle className="text-base font-semibold">{exercise.name}</CardTitle>
                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-foreground">
                                                    <Info className="w-4 h-4" />
                                                </Button>
                                            </DialogTrigger>
                                            <DialogContent className="p-0 border-none bg-transparent shadow-none max-w-[90vw] sm:max-w-md">
                                                <ExerciseDemo
                                                    exerciseName={exercise.name}
                                                    instructionUrl={exercise.instructionUrl}
                                                    steps={exercise.steps}
                                                />
                                            </DialogContent>
                                        </Dialog>
                                    </CardHeader>
                                    <CardContent className="pt-4 space-y-3">
                                        <div className="grid grid-cols-10 gap-2 mb-2 text-xs text-muted-foreground text-center font-medium uppercase tracking-wider">
                                            <div className="col-span-1">Set</div>
                                            <div className="col-span-3">kg</div>
                                            <div className="col-span-3">Reps</div>
                                            <div className="col-span-3">Check</div>
                                        </div>
                                        <AnimatePresence initial={false}>
                                            {exercise.sets.map((set, index) => (
                                                <motion.div
                                                    key={set.id}
                                                    className="grid grid-cols-10 gap-2 items-center"
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: "auto" }}
                                                    exit={{ opacity: 0, height: 0, overflow: "hidden" }}
                                                >
                                                    <div className="col-span-1 text-center font-mono text-sm text-muted-foreground">
                                                        {index + 1}
                                                    </div>
                                                    <div className="col-span-3">
                                                        <Input
                                                            type="number"
                                                            value={set.weight || ''}
                                                            onChange={(e) => updateSet(exercise.id, set.id, 'weight', Number(e.target.value))}
                                                            className="h-8 text-center text-base"
                                                            placeholder="0"
                                                        />
                                                    </div>
                                                    <div className="col-span-3">
                                                        <Input
                                                            type="number"
                                                            value={set.reps || ''}
                                                            onChange={(e) => updateSet(exercise.id, set.id, 'reps', Number(e.target.value))}
                                                            className="h-8 text-center text-base"
                                                            placeholder="0"
                                                        />
                                                    </div>
                                                    <div className="col-span-3 flex justify-center gap-2">
                                                        <Button
                                                            variant={set.completed ? "default" : "outline"}
                                                            size="icon"
                                                            className={`h-8 w-8 ${set.completed ? "bg-green-600 hover:bg-green-700" : ""}`}
                                                            onClick={() => updateSet(exercise.id, set.id, 'completed', !set.completed)}
                                                        >
                                                            <CheckCircle2 className="w-4 h-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-8 w-8 text-destructive hover:bg-destructive/10"
                                                            onClick={() => removeSet(exercise.id, set.id)}
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </Button>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </AnimatePresence>
                                        <div className="flex justify-center pt-2">
                                            <Button variant="ghost" size="sm" onClick={() => addSet(exercise.id)} className="w-full text-muted-foreground hover:text-foreground">
                                                <Plus className="w-4 h-4 mr-2" /> Add Set
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}

            {/* Floating Action Button for adding exercise */}
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                <SheetTrigger asChild>
                    <Button className="fixed bottom-20 right-4 h-14 w-14 rounded-full shadow-xl z-20" size="icon">
                        <Plus className="h-6 w-6" />
                    </Button>
                </SheetTrigger>
                <SheetContent side="bottom" className="rounded-t-xl h-[80vh] overflow-y-auto">
                    <SheetHeader className="mb-4">
                        <SheetTitle>Add Exercise</SheetTitle>
                    </SheetHeader>

                    <ExerciseSelector onSelect={(exercise) => {
                        const newExercise: Exercise = {
                            id: crypto.randomUUID(),
                            name: exercise.name,
                            instructionUrl: exercise.instructionUrl,
                            steps: exercise.steps,
                            sets: [{ id: crypto.randomUUID(), reps: 0, weight: 0, completed: false }]
                        };
                        setExercises((prev) => [...prev, newExercise]);
                        setNewExerciseName("");
                        setIsSheetOpen(false);
                    }} />

                    {/* Fallback Manual Input */}
                    <div className="mt-8 pt-8 border-t border-border pb-10">
                        <p className="text-sm text-muted-foreground mb-4">Or type manually:</p>
                        <div className="flex gap-2">
                            <Input
                                placeholder="Custom Exercise Name"
                                value={newExerciseName}
                                onChange={(e) => setNewExerciseName(e.target.value)}
                            />
                            <Button onClick={addExercise} disabled={!newExerciseName.trim()}>Add</Button>
                        </div>
                    </div>
                </SheetContent>
            </Sheet>
        </div>
    );
}
