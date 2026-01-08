import React from 'react';
import { cn } from '../../utils/utils';

interface LayoutProps {
    children: React.ReactNode;
    mode: 'focus' | 'break';
}

export const Layout = ({ children, mode }: LayoutProps) => {
    return (
        <div
            className={cn(
                'relative min-h-screen w-full flex flex-col items-center justify-center transition-colors duration-1000 ease-in-out font-sans',
                mode === 'focus' ? 'bg-zen-50' : 'bg-zen-100'
            )}
        >
            {/* Background Ambient Effect */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                    className={cn(
                        'absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full mix-blend-multiply filter blur-[80px] opacity-30 animate-blob transition-colors duration-1000',
                        mode === 'focus' ? 'bg-blue-100' : 'bg-orange-100'
                    )}
                />
                <div
                    className={cn(
                        'absolute top-[-20%] right-[-10%] w-[70vw] h-[70vw] rounded-full mix-blend-multiply filter blur-[80px] opacity-30 animate-blob animation-delay-2000 transition-colors duration-1000',
                        mode === 'focus' ? 'bg-indigo-100' : 'bg-yellow-100'
                    )}
                />
                <div
                    className={cn(
                        'absolute bottom-[-20%] left-[20%] w-[70vw] h-[70vw] rounded-full mix-blend-multiply filter blur-[80px] opacity-30 animate-blob animation-delay-4000 transition-colors duration-1000',
                        mode === 'focus' ? 'bg-slate-200' : 'bg-amber-100'
                    )}
                />
            </div>

            <div className="z-10 w-full max-w-md px-4 flex flex-col items-center">
                {children}
            </div>
        </div>
    );
};
