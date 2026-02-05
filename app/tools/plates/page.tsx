"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { calculatePlates, AVAILABLE_PLATES } from "@/lib/plate-calculator";

export default function PlateCalculatorPage() {
    const [targetWeight, setTargetWeight] = useState("225");
    const [barWeight, setBarWeight] = useState("45");
    const [result, setResult] = useState<{ plates: number[], remaining: number } | null>(null);

    const handleCalculate = () => {
        const target = parseFloat(targetWeight);
        const bar = parseFloat(barWeight);
        if (!isNaN(target) && !isNaN(bar)) {
            setResult(calculatePlates(target, bar));
        }
    };

    const getPlateColor = (weight: number) => {
        return AVAILABLE_PLATES.find(p => p.weight === weight)?.color || "bg-gray-500";
    };

    return (
        <div className="p-4 space-y-6 pb-20">
            <header className="mb-6">
                <h1 className="text-2xl font-bold">Plate Calculator</h1>
                <p className="text-muted-foreground">Load up the bar correctly</p>
            </header>

            <Card>
                <CardHeader>
                    <CardTitle>Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Target Weight</Label>
                            <Input
                                type="number"
                                value={targetWeight}
                                onChange={(e) => setTargetWeight(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Bar Weight</Label>
                            <Input
                                type="number"
                                value={barWeight}
                                onChange={(e) => setBarWeight(e.target.value)}
                            />
                        </div>
                    </div>
                    <Button className="w-full" onClick={handleCalculate}>Calculate</Button>
                </CardContent>
            </Card>

            {result && (
                <Card className="overflow-hidden">
                    <CardHeader>
                        <CardTitle>Load This (Per Side)</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {/* Visualizer */}
                        <div className="flex items-center justify-center bg-zinc-900 p-4 rounded-lg h-32 relative">
                            {/* Bar */}
                            <div className="absolute left-0 right-0 h-4 bg-gray-400 z-0"></div>
                            {/* Plates */}
                            <div className="flex items-center z-10 gap-1">
                                {/* Inner collar */}
                                <div className="w-4 h-12 bg-gray-500 rounded-sm"></div>

                                {result.plates.length > 0 ? (
                                    result.plates.map((weight, i) => (
                                        <div
                                            key={i}
                                            className={`w-4 md:w-6 ${getPlateColor(weight)} border border-zinc-800 rounded-sm flex items-center justify-center text-[10px] text-black font-bold`}
                                            style={{ height: `${Math.min(100, weight + 40)}%` }}
                                        >
                                            <span className="hidden md:block rotate-90">{weight}</span>
                                        </div>
                                    ))
                                ) : (
                                    <span className="text-xs text-muted-foreground bg-background px-2 py-1 rounded">Empty Bar</span>
                                )}

                                {/* Outer collar often implied */}
                            </div>
                        </div>

                        {/* Text Summary */}
                        <div className="flex flex-wrap gap-2 justify-center">
                            {result.plates.map((weight, i) => (
                                <span key={i} className="px-2 py-1 bg-muted rounded text-sm font-mono">
                                    {weight}
                                </span>
                            ))}
                        </div>

                        {result.remaining > 0 && (
                            <p className="text-center text-xs text-yellow-500">
                                Cannot match perfectly. diff: {result.remaining} lbs
                            </p>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
