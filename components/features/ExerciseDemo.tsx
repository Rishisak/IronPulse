"use client";

import { useState } from "react";
import Image from "next/image";
import { Dumbbell } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface ExerciseDemoProps {
    exerciseName: string;
    instructionUrl?: string;
    steps?: string[];
}

export function ExerciseDemo({ exerciseName, instructionUrl, steps }: ExerciseDemoProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    return (
        <Card className="overflow-hidden border-border bg-card/50 backdrop-blur-sm">
            <CardHeader className="py-4">
                <CardTitle className="text-lg">{exerciseName}</CardTitle>
            </CardHeader>

            <div className="relative aspect-video w-full bg-muted/20 flex items-center justify-center">
                {instructionUrl && !hasError ? (
                    <>
                        {isLoading && <Skeleton className="absolute inset-0 w-full h-full" />}
                        <Image
                            src={instructionUrl}
                            alt={exerciseName}
                            fill
                            className={`object-cover transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
                            onLoadingComplete={() => setIsLoading(false)}
                            onError={() => {
                                setHasError(true);
                                setIsLoading(false);
                            }}
                            unoptimized={true} // Critical for GIFs
                        />
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center text-muted-foreground gap-2">
                        <Dumbbell className="w-12 h-12 opacity-20" />
                        <span className="text-xs font-medium uppercase tracking-wider opacity-60">No Preview Available</span>
                    </div>
                )}
            </div>

            <CardContent className="pt-4 pb-4">
                {steps && steps.length > 0 ? (
                    <div className="space-y-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">How To Perform</h4>
                        <ol className="list-decimal list-inside space-y-1 text-sm text-foreground/90">
                            {steps.map((step, index) => (
                                <li key={index} className="leading-relaxed pl-1 marker:text-muted-foreground marker:font-medium">
                                    {step}
                                </li>
                            ))}
                        </ol>
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground italic text-center">
                        Instructions coming soon.
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
