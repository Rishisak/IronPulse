"use client";

import { useEffect, useState } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface ConsistencyHeatmapProps {
    workoutDates: string[]; // ISO strings
}

export function ConsistencyHeatmap({ workoutDates }: ConsistencyHeatmapProps) {
    const [days, setDays] = useState<{ date: string; intensity: number }[]>([]);

    useEffect(() => {
        // Generate last 90 days (approx 3 months)
        const today = new Date();
        const tempDays = [];

        // Normalize workout dates to YYYY-MM-DD
        const normalize = (d: string) => d.split('T')[0];
        const workedOutOn = new Set(workoutDates.map(normalize));

        for (let i = 89; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(today.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];

            tempDays.push({
                date: dateStr,
                intensity: workedOutOn.has(dateStr) ? 1 : 0
            });
        }
        setDays(tempDays);
    }, [workoutDates]);

    // Group by weeks for the grid (simple column-major approach or just flex wrap)
    // For standard contribution graph feel, we want specific grid logic, but a simple flex-wrap grid is easier for mobile.
    // 90 days = ~13 weeks. 

    return (
        <div className="w-full overflow-x-auto pb-2">
            <div className="flex gap-1 min-w-[300px]">
                {/* Simple responsive grid approach: 7 rows, ~13 cols */}
                <div className="grid grid-rows-7 grid-flow-col gap-1">
                    {days.map((day) => (
                        <TooltipProvider key={day.date}>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <div
                                        className={`w-3 h-3 rounded-sm ${day.intensity > 0
                                                ? 'bg-green-500 shadow-sm shadow-green-500/20'
                                                : 'bg-muted/40' // Darker muted for empty
                                            }`}
                                    />
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p className="text-xs">{day.date}</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    ))}
                </div>
            </div>
            <div className="mt-2 flex items-center justify-end gap-2 text-[10px] text-muted-foreground">
                <span>Less</span>
                <div className="w-2 h-2 rounded-sm bg-muted/40" />
                <div className="w-2 h-2 rounded-sm bg-green-500" />
                <span>More</span>
            </div>
        </div>
    );
}
