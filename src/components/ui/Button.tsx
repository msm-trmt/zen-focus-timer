import React from 'react';
import { cn } from '../../utils/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    'inline-flex items-center justify-center rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-zen-200 disabled:opacity-50 disabled:pointer-events-none',
                    {
                        'bg-zen-800 text-zen-50 hover:bg-zen-900 hover:scale-105 shadow-lg hover:shadow-xl': variant === 'primary',
                        'bg-zen-200 text-zen-800 hover:bg-zen-100': variant === 'secondary',
                        'bg-transparent text-zen-800 hover:bg-zen-100/50': variant === 'ghost',
                        'h-8 px-4 text-sm': size === 'sm',
                        'h-12 px-8 text-base': size === 'md',
                        'h-16 px-10 text-lg': size === 'lg',
                    },
                    className
                )}
                {...props}
            />
        );
    }
);
