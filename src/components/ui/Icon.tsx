import { type LucideIcon } from 'lucide-react';
import { cn } from '../../utils/utils';

interface IconProps {
    icon: LucideIcon;
    className?: string;
    size?: number;
}

export const Icon = ({ icon: IconComponent, className, size = 24 }: IconProps) => {
    return <IconComponent className={cn('text-current', className)} size={size} />;
};
