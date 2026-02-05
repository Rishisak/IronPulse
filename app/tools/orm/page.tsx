"use client"

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function ORMCalculator() {
    const [weight, setWeight] = useState("");
    const [reps, setReps] = useState("");
    const [orm, setOrm] = useState<number | null>(null);

    const calculateORM = () => {
        const w = parseFloat(weight);
        const r = parseFloat(reps);

        if (w > 0 && r > 0) {
            // Epley Formula
            const val = w * (1 + r / 30);
            setOrm(Math.round(val));
        }
    };

    return (
        <div className="p-4 space-y-6 pb-20">
            <header className="mb-6">
                <h1 className="text-2xl font-bold">1RM Estimate</h1>
                <p className="text-sm text-muted-foreground">Based on Epley Formula</p>
            </header>

            <Card>
                <CardHeader>
                    <CardTitle>Lift Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label>Lifted Weight (kg)</Label>
                        <Input
                            type="number"
                            placeholder="100"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label>Reps Performed</Label>
                        <Input
                            type="number"
                            placeholder="5"
                            value={reps}
                            onChange={(e) => setReps(e.target.value)}
                        />
                    </div>
                    <Button className="w-full" onClick={calculateORM}>Calculate</Button>
                </CardContent>
            </Card>

            {orm !== null && (
                <Card>
                    <CardContent className="pt-6 text-center space-y-2">
                        <div className="text-sm text-muted-foreground">Estimated One-Rep Max</div>
                        <div className="text-4xl font-bold text-primary">{orm} <span className="text-xl text-muted-foreground">kg</span></div>
                        <div className="text-xs text-muted-foreground pt-2">
                            Percentages:
                            <div className="flex justify-between mt-2 px-4">
                                <div className="flex flex-col">
                                    <span className="font-bold">90%</span>
                                    <span>{Math.round(orm * 0.9)}</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-bold">75%</span>
                                    <span>{Math.round(orm * 0.75)}</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-bold">60%</span>
                                    <span>{Math.round(orm * 0.6)}</span>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
