export interface Set {
    id: string;
    reps: number;
    weight: number;
    completed: boolean;
}

export interface Exercise {
    id: string;
    name: string;
    sets: Set[];
    instructionUrl?: string;
    steps?: string[];
}

export interface Workout {
    id: string;
    date: string; // ISO string
    name: string;
    exercises: Exercise[];
    durationSeconds: number;
}

export interface UserStats {
    streak: number;
    lastWorkoutDate: string | null;
    workoutsThisWeek: number;
    totalWorkouts: number;
}

export interface NutritionDay {
    date: string;
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
}

export const DEFAULT_STATS: UserStats = {
    streak: 0,
    lastWorkoutDate: null,
    workoutsThisWeek: 0,
    totalWorkouts: 0,
};
