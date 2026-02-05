"use client"

import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw } from "lucide-react";

export default function RestTimer() {
    const [timeLeft, setTimeLeft] = useState(0);
    const [isActive, setIsActive] = useState(false);
    const [duration, setDuration] = useState(0); // To track progress
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        if (isActive && timeLeft > 0) {
            intervalRef.current = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            if (intervalRef.current) clearInterval(intervalRef.current);
            // Optional: Play sound here
        }

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [isActive, timeLeft]);

    const startTimer = (seconds: number) => {
        setTimeLeft(seconds);
        setDuration(seconds);
        setIsActive(true);
    };

    const toggleTimer = () => {
        setIsActive(!isActive);
    };

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(0);
        setDuration(0);
    };

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    const progress = duration > 0 ? ((duration - timeLeft) / duration) * 100 : 0;

    return (
        <div className="p-4 space-y-6 pb-20">
            <header className="mb-6">
                <h1 className="text-2xl font-bold">Rest Timer</h1>
            </header>

            <div className="flex justify-center mb-8">
                <div className="relative w-64 h-64 flex items-center justify-center rounded-full border-8 border-muted">
                    <svg className="absolute w-full h-full transform -rotate-90 text-primary">
                        <circle
                            cx="128"
                            cy="128"
                            r="120"
                            stroke="currentColor"
                            strokeWidth="8"
                            fill="transparent"
                            strokeDasharray={2 * Math.PI * 120}
                            strokeDashoffset={2 * Math.PI * 120 * (1 - progress / 100)} // Inverse because we want it to fill up or empty? Let's make it fill.
                            className="transition-all duration-1000 ease-linear"
                        />
                    </svg>
                    <div className="text-6xl font-mono font-bold z-10">{formatTime(timeLeft)}</div>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
                {[30, 60, 90].map((sec) => (
                    <Button key={sec} variant="outline" onClick={() => startTimer(sec)}>
                        {sec}s
                    </Button>
                ))}
            </div>

            <div className="flex justify-center gap-4">
                <Button size="lg" className="w-32 rounded-full" onClick={toggleTimer} disabled={timeLeft === 0 && !isActive}>
                    {isActive ? <Pause className="fill-current" /> : <Play className="fill-current" />}
                </Button>
                <Button size="lg" variant="secondary" className="w-32 rounded-full" onClick={resetTimer}>
                    <RotateCcw />
                </Button>
            </div>
        </div>
    );
}
