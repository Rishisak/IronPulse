"use client";

import * as React from "react";
import { ChevronsUpDown, Dumbbell, Heart, Activity, Home, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";

import { Badge } from "@/components/ui/badge";
import { ALL_EXERCISES, Exercise, MuscleGroup, Location } from "@/data/exercise-db";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ExerciseSelectorProps {
    onSelect: (exercise: Exercise) => void;
}

const MUSCLE_CHIPS: MuscleGroup[] = ["Chest", "Back", "Legs", "Shoulders", "Biceps", "Triceps", "Core", "Cardio"];

export function ExerciseSelector({ onSelect }: ExerciseSelectorProps) {
    const [activeFilter, setActiveFilter] = React.useState<MuscleGroup | null>(null);
    const [locationFilter, setLocationFilter] = React.useState<Location | "All">("All");

    // Filter exercises
    const filteredExercises = ALL_EXERCISES.filter(ex => {
        const matchesMuscle = activeFilter ? ex.muscle === activeFilter : true;
        const matchesLocation = locationFilter === "All" ? true : (ex.location === locationFilter || ex.location === "Both");
        return matchesMuscle && matchesLocation;
    });

    // Group by muscle
    const groupedExercises = filteredExercises.reduce((acc, exercise) => {
        if (!acc[exercise.muscle]) {
            acc[exercise.muscle] = [];
        }
        acc[exercise.muscle].push(exercise);
        return acc;
    }, {} as Record<MuscleGroup, Exercise[]>);

    return (
        <div className="space-y-4">
            {/* Location Toggle */}
            <div className="flex justify-center">
                <Tabs value={locationFilter} onValueChange={(v) => setLocationFilter(v as Location | "All")} className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="All">All</TabsTrigger>
                        <TabsTrigger value="Gym"><Building2 className="w-4 h-4 mr-2" />Gym</TabsTrigger>
                        <TabsTrigger value="Home"><Home className="w-4 h-4 mr-2" />Home</TabsTrigger>
                    </TabsList>
                </Tabs>
            </div>

            {/* Quick Filter Chips */}
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                <Badge
                    variant={activeFilter === null ? "default" : "outline"}
                    className="cursor-pointer whitespace-nowrap px-3 py-1"
                    onClick={() => setActiveFilter(null)}
                >
                    All Muscles
                </Badge>
                {MUSCLE_CHIPS.map((muscle) => (
                    <Badge
                        key={muscle}
                        variant={activeFilter === muscle ? "default" : "outline"}
                        className="cursor-pointer whitespace-nowrap px-3 py-1"
                        onClick={() => setActiveFilter(muscle === activeFilter ? null : muscle)}
                    >
                        {muscle}
                    </Badge>
                ))}
            </div>

            {/* Select Box - Inline Command */}
            <Command className="border rounded-lg shadow-sm h-[400px] md:h-[500px]">
                <CommandInput placeholder="Search exercise..." />
                <CommandList className="max-h-full overflow-y-auto">
                    <CommandEmpty>No exercise found.</CommandEmpty>
                    {Object.entries(groupedExercises).map(([muscle, group]) => (
                        <CommandGroup key={muscle} heading={muscle}>
                            {group.map((exercise) => (
                                <CommandItem
                                    key={exercise.id}
                                    value={exercise.name}
                                    onSelect={() => {
                                        onSelect(exercise);
                                    }}
                                    className="cursor-pointer py-3"
                                >
                                    <div className="flex items-center gap-3 w-full">
                                        {exercise.muscle === "Cardio" ? (
                                            <Heart className="w-4 h-4 text-red-500 shrink-0" />
                                        ) : (
                                            <Dumbbell className="w-4 h-4 text-blue-500 shrink-0" />
                                        )}
                                        <div className="flex flex-col">
                                            <span className="font-medium text-sm">{exercise.name}</span>
                                            <span className="text-[10px] text-muted-foreground">{exercise.equipment}</span>
                                        </div>
                                        <div className="ml-auto flex flex-col items-end">
                                            <span className="text-[10px] bg-secondary px-1 rounded text-secondary-foreground">{exercise.location}</span>
                                        </div>
                                    </div>
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    ))}
                </CommandList>
            </Command>
        </div>
    );
}
