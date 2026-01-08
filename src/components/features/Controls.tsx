import { Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';

interface ControlsProps {
    isActive: boolean;
    onToggle: () => void;
    onReset: () => void;
    mode: 'focus' | 'break';
    onSwitchMode: (mode: 'focus' | 'break') => void;
}

export const Controls = ({ isActive, onToggle, onReset, mode, onSwitchMode }: ControlsProps) => {
    return (
        <div className="flex flex-col items-center gap-8 w-full">
            {/* Main Controls */}
            <div className="flex items-center gap-6">
                <Button
                    onClick={onReset}
                    variant="ghost"
                    size="md"
                    className="hover:rotate-[-10deg]"
                    aria-label="Reset Timer"
                >
                    <Icon icon={RotateCcw} size={20} />
                </Button>

                <Button
                    onClick={onToggle}
                    variant="primary"
                    size="lg"
                    aria-label={isActive ? "Pause Timer" : "Start Timer"}
                    className="w-20 h-20 !rounded-full !p-0"
                >
                    <Icon icon={isActive ? Pause : Play} size={28} className="translate-x-0.5" />
                </Button>

                {/* Mode Switcher (Implicitly visible via state, but we provide buttons to switch manually) */}
                {/* Actually, let's put mode switching below or handling it cleanly. 
           For now, let's keep reset and toggle here.
           Maybe "Skip" or "Switch" button?
       */}
            </div>

            {/* Mode Selection */}
            <div className="flex bg-zen-200/50 p-1 rounded-full">
                <button
                    onClick={() => onSwitchMode('focus')}
                    className={`
                flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                ${mode === 'focus' ? 'bg-white shadow-sm text-zen-900' : 'text-zen-800/60 hover:text-zen-800'}
            `}
                >
                    <Icon icon={Brain} size={16} />
                    Focus
                </button>
                <button
                    onClick={() => onSwitchMode('break')}
                    className={`
                flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                ${mode === 'break' ? 'bg-white shadow-sm text-zen-900' : 'text-zen-800/60 hover:text-zen-800'}
            `}
                >
                    <Icon icon={Coffee} size={16} />
                    Break
                </button>
            </div>
        </div>
    );
};
