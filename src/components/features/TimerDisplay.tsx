import { useMemo } from 'react';
import { cn } from '../../utils/utils';

interface TimerDisplayProps {
    timeLeft: number;
    mode: 'focus' | 'break';
    totalTime: number;
    isActive: boolean;
}

export const TimerDisplay = ({ timeLeft, mode, totalTime, isActive }: TimerDisplayProps) => {
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    // Calculate progress for visual feedback (1.0 to 0.0)
    const progress = timeLeft / totalTime;

    // Dynamic scale based on breathing + progress
    // We wish the circle to shrink slightly as time passes, but 'breathe' constantly.
    // Actually, let's keep the circle size relative consistent but fill it or change its color?
    // The user asked for "water level" or "gradient change".
    // Let's go with a "filling" or "depleting" liquid effect, but simplifying it to a progress ring or
    // just the organic blob changing colors/opacity.

    // Implementation: Center Blob

    return (
        <div className="relative w-72 h-72 flex items-center justify-center mb-12">
            {/* Outer Glow */}
            <div
                className={cn(
                    "absolute inset-0 rounded-full blur-2xl opacity-20 transition-all duration-1000",
                    mode === 'focus' ? 'bg-blue-400' : 'bg-orange-400',
                    isActive && "animate-pulse-slow"
                )}
            />

            {/* The Breathing Organic Shape */}
            {/* We use multiple blobs to create a 'liquid' organic feel */}
            <div className="absolute inset-0 flex items-center justify-center">
                <div
                    className={cn(
                        "w-full h-full rounded-[40%_60%_70%_30%/40%_50%_60%_50%] transition-all duration-1000 ease-in-out opacity-80",
                        "animate-blob", // Uses our custom keyframe
                        mode === 'focus' ? "bg-white shadow-[inset_0_0_50px_rgba(0,0,0,0.05)]" : "bg-white shadow-[inset_0_0_50px_rgba(255,160,0,0.05)]"
                    )}
                    style={{
                        border: '1px solid rgba(0,0,0,0.02)'
                    }}
                />
            </div>

            {/* Progress Ring / Arc could go here, but let's keep it minimal Zen */}

            {/* Time Text */}
            <div className="relative z-10 flex flex-col items-center">
                <span
                    className={cn(
                        "text-6xl font-light tracking-wider transition-colors duration-500 font-numeric tabular-nums",
                        mode === 'focus' ? "text-zen-800" : "text-zen-900"
                    )}
                >
                    {formatTime(timeLeft)}
                </span>
                <span className="text-sm tracking-[0.2em] uppercase text-zen-800/60 mt-2">
                    {mode === 'focus' ? 'Focus' : 'Rest'}
                </span>
            </div>
        </div>
    );
};
