import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus, LucideIcon } from "lucide-react";

interface StatCardProps {
    title: string;
    value: string;
    change?: number;
    changeLabel?: string;
    icon?: LucideIcon;
    iconColor?: string;
    className?: string;
}

export function StatCard({
    title,
    value,
    change,
    changeLabel,
    icon: Icon,
    iconColor = "text-primary",
    className,
}: StatCardProps) {
    const isPositive = change !== undefined && change > 0;
    const isNegative = change !== undefined && change < 0;
    const isNeutral = change === undefined || change === 0;

    return (
        <Card className={cn("p-6 card-hover", className)}>
            <div className="flex items-start justify-between">
                <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">{title}</p>
                    <p className="text-2xl font-bold text-foreground">{value}</p>

                    {change !== undefined && (
                        <div className="flex items-center gap-1">
                            {isPositive && (
                                <TrendingUp className="w-4 h-4 text-success" />
                            )}
                            {isNegative && (
                                <TrendingDown className="w-4 h-4 text-destructive" />
                            )}
                            {isNeutral && (
                                <Minus className="w-4 h-4 text-muted-foreground" />
                            )}
                            <span
                                className={cn(
                                    "text-sm font-medium",
                                    isPositive && "text-success",
                                    isNegative && "text-destructive",
                                    isNeutral && "text-muted-foreground"
                                )}
                            >
                                {isPositive && "+"}
                                {change}%
                            </span>
                            {changeLabel && (
                                <span className="text-sm text-muted-foreground">
                                    {changeLabel}
                                </span>
                            )}
                        </div>
                    )}
                </div>

                {Icon && (
                    <div className={cn("p-3 rounded-xl bg-primary/10", iconColor)}>
                        <Icon className="w-6 h-6" />
                    </div>
                )}
            </div>
        </Card>
    );
}
