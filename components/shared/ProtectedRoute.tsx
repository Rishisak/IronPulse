"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

import { useSyncWorkouts } from "@/hooks/useSyncWorkouts";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { user, loading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    // Trigger Data Migration/Sync
    useSyncWorkouts();

    useEffect(() => {
        if (!loading && !user && pathname !== "/login" && pathname !== "/onboarding") {
            router.push("/login");
        }
    }, [user, loading, router, pathname]);

    if (loading) {
        return (
            <div className="h-screen w-full flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    // Allow access to login/onboarding without user, but if user exists and is on login, maybe redirect to home?
    // For now simple protection: if no user and not on public pages -> nothing rendered (effect redirects)
    if (!user && pathname !== "/login") {
        return null;
    }

    return <>{children}</>;
}
