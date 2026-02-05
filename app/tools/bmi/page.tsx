"use client"

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function BMICalculator() {
    const [height, setHeight] = useState("");
    const [weight, setWeight] = useState("");
    const [bmi, setBmi] = useState<number | null>(null);

    const calculateBMI = () => {
        const h = parseFloat(height) / 100; // cm to m
        const w = parseFloat(weight);
        if (h > 0 && w > 0) {
            const val = w / (h * h);
            setBmi(parseFloat(val.toFixed(1)));
        }
    };

    const getCategory = (val: number) => {
        if (val < 18.5) return { label: "Underweight", color: "text-blue-500" };
        if (val < 25) return { label: "Normal weight", color: "text-green-500" };
        if (val < 30) return { label: "Overweight", color: "text-yellow-500" };
        return { label: "Obese", color: "text-red-500" };
    };

    return (
        <div className="p-4 space-y-6 pb-20">
            <header className="mb-6">
                <h1 className="text-2xl font-bold">BMI Calculator</h1>
            </header>

            <Card>
                <CardHeader>
                    <CardTitle>Enter Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label>Height (cm)</Label>
                        <Input
                            type="number"
                            placeholder="180"
                            value={height}
                            onChange={(e) => setHeight(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label>Weight (kg)</Label>
                        <Input
                            type="number"
                            placeholder="75"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                        />
                    </div>
                    <Button className="w-full" onClick={calculateBMI}>Calculate</Button>
                </CardContent>
            </Card>

            {bmi !== null && (
                <Card>
                    <CardContent className="pt-6 text-center space-y-2">
                        <div className="text-sm text-muted-foreground">Your BMI</div>
                        <div className="text-4xl font-bold">{bmi}</div>
                        <div className={`text-lg font-medium ${getCategory(bmi).color}`}>
                            {getCategory(bmi).label}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
