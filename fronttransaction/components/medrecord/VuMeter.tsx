import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface VuMeterProps {
    isActive: boolean;
    level?: number; // 0-100
    className?: string;
}

const VuMeter = ({ isActive, level = 0, className }: VuMeterProps) => {
    const [displayLevel, setDisplayLevel] = useState(0);

    useEffect(() => {
        if (isActive) {
            // Simulate audio level changes for demo
            const interval = setInterval(() => {
                setDisplayLevel(level || Math.random() * 100);
            }, 100);
            return () => clearInterval(interval);
        } else {
            setDisplayLevel(0);
        }
    }, [isActive, level]);

    const bars = Array.from({ length: 20 }, (_, i) => {
        const barThreshold = (i + 1) * 5;
        const isLit = displayLevel >= barThreshold;

        let barColor = "bg-secondary";
        if (i >= 16) barColor = "bg-destructive";
        else if (i >= 12) barColor = "bg-yellow-500";

        return (
            <div
                key={i}
                className={cn(
                    "w-2 rounded-full transition-all duration-100 vu-bar",
                    isLit ? barColor : "bg-muted"
                )}
                style={{
                    height: isLit ? `${Math.min(100, (i + 1) * 5)}%` : "20%",
                    opacity: isLit ? 1 : 0.3,
                }}
            />
        );
    });

    return (
        <div className={cn("flex items-end gap-1 h-24 neu-pressed p-4 rounded-xl", className)}>
            {bars}
        </div>
    );
};

export default VuMeter;
