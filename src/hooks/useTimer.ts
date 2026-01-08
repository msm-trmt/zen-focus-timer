import { useState, useEffect, useCallback, useRef } from 'react';

type TimerMode = 'focus' | 'break';

interface UseTimerProps {
    initialFocusTime?: number; // in seconds
    initialBreakTime?: number; // in seconds
    onTimerComplete?: () => void;
}

export function useTimer({
    initialFocusTime = 25 * 60,
    initialBreakTime = 5 * 60,
    onTimerComplete,
}: UseTimerProps = {}) {
    const [mode, setMode] = useState<TimerMode>('focus');
    const [timeLeft, setTimeLeft] = useState(initialFocusTime);
    const [isActive, setIsActive] = useState(false);

    const tick = useRef<number | null>(null);

    const resetTimer = useCallback(() => {
        setIsActive(false);
        setTimeLeft(mode === 'focus' ? initialFocusTime : initialBreakTime);
        if (tick.current) {
            clearInterval(tick.current);
            tick.current = null;
        }
    }, [mode, initialFocusTime, initialBreakTime]);

    const toggleTimer = useCallback(() => {
        setIsActive((prev) => !prev);
    }, []);

    const switchMode = useCallback((newMode: TimerMode) => {
        setMode(newMode);
        setIsActive(false);
        setTimeLeft(newMode === 'focus' ? initialFocusTime : initialBreakTime);
    }, [initialFocusTime, initialBreakTime]);

    useEffect(() => {
        if (isActive && timeLeft > 0) {
            tick.current = window.setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            if (tick.current) clearInterval(tick.current);
            if (onTimerComplete) onTimerComplete();
        }

        return () => {
            if (tick.current) clearInterval(tick.current);
        };
    }, [isActive, timeLeft, onTimerComplete]);

    return {
        timeLeft,
        isActive,
        mode,
        toggleTimer,
        resetTimer,
        switchMode,
    };
}
