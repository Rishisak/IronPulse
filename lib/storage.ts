"use client"

import { Workout, UserStats, DEFAULT_STATS } from "@/lib/types";

const WORKOUTS_KEY = "ironpulse_workouts";
const STATS_KEY = "ironpulse_stats";

// Helper to safely parse JSON
const safeParse = <T>(key: string, fallback: T): T => {
    if (typeof window === "undefined") return fallback;
    const item = localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : fallback;
};

export const getWorkouts = (): Workout[] => {
    return safeParse<Workout[]>(WORKOUTS_KEY, []);
};

export const saveWorkout = (workout: Workout) => {
    const workouts = getWorkouts();
    const updatedWorkouts = [workout, ...workouts];
    localStorage.setItem(WORKOUTS_KEY, JSON.stringify(updatedWorkouts));
    updateStats(workout.date);
};

export const getUserStats = (): UserStats => {
    return safeParse<UserStats>(STATS_KEY, DEFAULT_STATS);
};

const updateStats = (workoutDateIso: string) => {
    const stats = getUserStats();
    const workoutDate = new Date(workoutDateIso);
    const now = new Date();

    // Update total
    stats.totalWorkouts += 1;

    // Update streak (simplified logic: if last workout was yesterday or today, keep streak)
    const lastDate = stats.lastWorkoutDate ? new Date(stats.lastWorkoutDate) : null;

    if (lastDate) {
        const diffTime = Math.abs(workoutDate.getTime() - lastDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays <= 1) {
            // already same day or consecutive
            if (diffDays === 1) stats.streak += 1;
        } else {
            stats.streak = 1; // broken streak
        }
    } else {
        stats.streak = 1;
    }

    stats.lastWorkoutDate = workoutDateIso;

    // Weekly count logic could be complex, resetting every Monday or rolling 7 days.
    // For MVP, just increment. Real impl would check week boundaries.
    stats.workoutsThisWeek += 1;

    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
};
