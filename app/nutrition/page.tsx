"use client"

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function NutritionPage() {
    const [macros, setMacros] = useState({
        calories: 0,
        protein: 0,
        carbs: 0,
        fats: 0
    });

    const goals = {
        calories: 2500,
        protein: 180,
        carbs: 250,
        fats: 70
    };

    const updateMacro = (key: keyof typeof macros, value: string) => {
        setMacros(prev => ({
            ...prev,
            [key]: Number(value)
        }));
    };

    const Metric = ({ label, value, goal, color }: { label: string, value: number, goal: number, color: string }) => {
        const percentage = Math.min((value / goal) * 100, 100);
        return (
            <div className="space-y-1">
                <div className="flex justify-between text-sm">
                    <span>{label}</span>
                    <span className="text-muted-foreground">{value} / {goal} g</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div
                        className={`h-full ${color} transition-all duration-500`}
                        style={{ width: `${percentage}%` }}
                    />
                </div>
            </div>
        );
    };

    return (
        <div className="p-4 space-y-6 pb-20">
            <header className="mb-6">
                <h1 className="text-2xl font-bold">Nutrition</h1>
                <p className="text-muted-foreground">Fuel your gains</p>
            </header>

            <Card className="bg-card border-border">
                <CardHeader>
                    <CardTitle>Daily Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <div className="flex justify-between text-base font-medium">
                            <span>Calories</span>
                            <span>{macros.calories} / {goals.calories} kcal</span>
                        </div>
                        <div className="h-4 w-full bg-muted rounded-full overflow-hidden">
                            <div
                                className="h-full bg-primary transition-all duration-500"
                                style={{ width: `${Math.min((macros.calories / goals.calories) * 100, 100)}%` }}
                            />
                        </div>
                    </div>

                    <Separator />

                    <Metric label="Protein" value={macros.protein} goal={goals.protein} color="bg-blue-500" />
                    <Metric label="Carbs" value={macros.carbs} goal={goals.carbs} color="bg-orange-500" />
                    <Metric label="Fats" value={macros.fats} goal={goals.fats} color="bg-yellow-500" />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Log Meals</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <span className="text-sm font-medium">Calories</span>
                            <Input type="number" placeholder="Add kcal" onChange={(e) => updateMacro('calories', e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <span className="text-sm font-medium">Protein (g)</span>
                            <Input type="number" placeholder="Add g" onChange={(e) => updateMacro('protein', e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <span className="text-sm font-medium">Carbs (g)</span>
                            <Input type="number" placeholder="Add g" onChange={(e) => updateMacro('carbs', e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <span className="text-sm font-medium">Fats (g)</span>
                            <Input type="number" placeholder="Add g" onChange={(e) => updateMacro('fats', e.target.value)} />
                        </div>
                    </div>
                    <Button variant="outline" className="w-full">Update Log (Demo)</Button>
                </CardContent>
            </Card>
        </div>
    );
}
