"use client";

import { useCallback } from "react";

type HapticType = 'light' | 'medium' | 'heavy' | 'success' | 'error';

export function useHaptic() {
    const trigger = useCallback((type: HapticType = 'light') => {
        if (typeof navigator === "undefined" || !navigator.vibrate) return;

        switch (type) {
            case 'light':
                navigator.vibrate(10);
                break;
            case 'medium':
                navigator.vibrate(20);
                break;
            case 'heavy':
                navigator.vibrate(40);
                break;
            case 'success':
                navigator.vibrate([10, 30, 10]); // Two quick taps
                break;
            case 'error':
                navigator.vibrate([30, 50, 30]); // Longer vibration
                break;
            default:
                navigator.vibrate(10);
        }
    }, []);

    return { trigger };
}
