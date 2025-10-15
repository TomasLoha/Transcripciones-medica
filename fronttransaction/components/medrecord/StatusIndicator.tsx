import { cn } from "@/lib/utils";

interface StatusIndicatorProps {
    isActive: boolean;
    label: string;
    variant?: "primary" | "secondary" | "recording";
    className?: string;
}

const StatusIndicator = ({
    isActive,
    label,
    variant = "primary",
    className
}: StatusIndicatorProps) => {
    const colorClasses = {
        primary: isActive ? "bg-primary shadow-[0_0_15px_hsl(var(--primary-glow))]" : "bg-muted",
        secondary: isActive ? "bg-secondary shadow-[0_0_15px_hsl(var(--secondary-glow))]" : "bg-muted",
        recording: isActive ? "bg-destructive shadow-[0_0_15px_hsl(var(--recording-glow))] pulse-recording" : "bg-muted",
    };

    return (
        <div className={cn("flex items-center gap-3 neu-flat px-6 py-3 rounded-xl", className)}>
            <div
                className={cn(
                    "w-3 h-3 rounded-full transition-all duration-300",
                    colorClasses[variant]
                )}
            />
            <span className="text-sm font-medium text-muted-foreground">{label}</span>
        </div>
    );
};

export default StatusIndicator;
