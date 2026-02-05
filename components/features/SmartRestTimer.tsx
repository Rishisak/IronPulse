"use client";

import { useEffect, useState, useRef } from "react";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerFooter, DrawerClose } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Plus, X, Play, Pause } from "lucide-react";
import { useHaptic } from "@/hooks/useHaptic";

interface SmartRestTimerProps {
    isOpen: boolean;
    onClose: () => void;
    defaultDuration?: number;
}

export function SmartRestTimer({ isOpen, onClose, defaultDuration = 60 }: SmartRestTimerProps) {
    const [timeLeft, setTimeLeft] = useState(defaultDuration);
    const [isActive, setIsActive] = useState(false);
    const { trigger } = useHaptic();
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    // Reset timer when opened
    useEffect(() => {
        if (isOpen) {
            setTimeLeft(defaultDuration);
            setIsActive(true);
            trigger('light'); // Feedback on open
        } else {
            setIsActive(false);
        }
    }, [isOpen, defaultDuration, trigger]);

    // Timer Logic
    useEffect(() => {
        if (isActive && timeLeft > 0) {
            intervalRef.current = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            trigger('success'); // Feedback on finish
            if (intervalRef.current) clearInterval(intervalRef.current);
        }

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [isActive, timeLeft, trigger]);

    const addTime = () => {
        setTimeLeft((prev) => prev + 30);
        trigger('medium');
    };

    const togglePause = () => {
        setIsActive(!isActive);
        trigger('light');
    };

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    return (
        <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DrawerContent className="pb-8">
                <DrawerHeader>
                    <DrawerTitle className="text-center text-sm font-medium uppercase tracking-widest text-muted-foreground">
                        Resting
                    </DrawerTitle>
                </DrawerHeader>

                <div className="flex flex-col items-center justify-center py-8 space-y-8">
                    {/* Timer Display */}
                    <div
                        className="text-7xl font-mono font-bold tabular-nums tracking-tighter"
                        onClick={togglePause}
                    >
                        {formatTime(timeLeft)}
                    </div>

                    {/* Controls */}
                    <div className="flex gap-4">
                        <Button size="lg" variant="outline" className="h-16 w-32 rounded-2xl text-lg" onClick={addTime}>
                            <Plus className="mr-2 h-5 w-5" /> 30s
                        </Button>
                        <Button
                            size="lg"
                            variant={isActive ? "secondary" : "default"}
                            className="h-16 w-32 rounded-2xl text-lg"
                            onClick={togglePause}
                        >
                            {isActive ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                        </Button>
                    </div>
                </div>

                <DrawerFooter>
                    <DrawerClose asChild>
                        <Button variant="ghost" size="lg" className="w-full text-muted-foreground" onClick={onClose}>
                            Skip Rest <X className="ml-2 h-4 w-4" />
                        </Button>
                    </DrawerClose>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    );
}
