"use client";

import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import { collection, writeBatch, doc } from "firebase/firestore";
import { getWorkouts, saveWorkout } from "@/lib/storage";

export function useSyncWorkouts() {
    const { user } = useAuth();

    useEffect(() => {
        const syncData = async () => {
            // 1. Check if user is logged in
            if (!user) return;

            // 2. Check for local workouts
            const localWorkouts = getWorkouts();
            if (localWorkouts.length === 0) return;

            console.log(`Found ${localWorkouts.length} local workouts to sync for user ${user.uid}`);

            try {
                const batch = writeBatch(db);
                const userWorkoutsRef = collection(db, "users", user.uid, "workouts");

                // 3. Add to batch
                localWorkouts.forEach((workout) => {
                    const docRef = doc(userWorkoutsRef, workout.id);
                    batch.set(docRef, workout);
                });

                // 4. Commit batch
                await batch.commit();
                console.log("Sync complete. Clearing local storage.");

                // 5. Clear local storage (or mark them as synced if we wanted hybrid)
                // For this MVP step, we just clear the array in local storage
                localStorage.removeItem("workouts");

                // Optionally, verify by re-fetching (not implemented here)
            } catch (error) {
                console.error("Error syncing workouts:", error);
            }
        };

        syncData();
    }, [user]);
}
