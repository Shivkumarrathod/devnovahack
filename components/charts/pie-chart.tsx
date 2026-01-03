"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface PieDataPoint {
    label: string;
    value: number;
    color: string;
}

interface PieChartProps {
    title: string;
    data: PieDataPoint[];
    className?: string;
    size?: number;
}

export function PieChart({ title, data, className, size = 180 }: PieChartProps) {
    const total = data.reduce((sum, d) => sum + d.value, 0);

    let currentAngle = -90; // Start from top

    const segments = data.map((d) => {
        const percentage = (d.value / total) * 100;
        const angle = (d.value / total) * 360;
        const startAngle = currentAngle;
        const endAngle = currentAngle + angle;
        currentAngle = endAngle;

        // Calculate path for donut segment
        const innerRadius = 35;
        const outerRadius = 48;

        const startAngleRad = (startAngle * Math.PI) / 180;
        const endAngleRad = (endAngle * Math.PI) / 180;

        const x1 = 50 + outerRadius * Math.cos(startAngleRad);
        const y1 = 50 + outerRadius * Math.sin(startAngleRad);
        const x2 = 50 + outerRadius * Math.cos(endAngleRad);
        const y2 = 50 + outerRadius * Math.sin(endAngleRad);
        const x3 = 50 + innerRadius * Math.cos(endAngleRad);
        const y3 = 50 + innerRadius * Math.sin(endAngleRad);
        const x4 = 50 + innerRadius * Math.cos(startAngleRad);
        const y4 = 50 + innerRadius * Math.sin(startAngleRad);

        const largeArcFlag = angle > 180 ? 1 : 0;

        const path = `
      M ${x1} ${y1}
      A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${x2} ${y2}
      L ${x3} ${y3}
      A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${x4} ${y4}
      Z
    `;

        return {
            ...d,
            percentage,
            path,
        };
    });

    return (
        <Card className={cn("overflow-hidden", className)}>
            <CardHeader className="pb-2">
                <CardTitle className="text-base font-medium">{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-6">
                    {/* Chart */}
                    <div style={{ width: size, height: size }} className="relative flex-shrink-0">
                        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                            {segments.map((segment, i) => (
                                <path
                                    key={i}
                                    d={segment.path}
                                    fill={segment.color}
                                    className="transition-opacity hover:opacity-80"
                                    style={{ transformOrigin: "50% 50%" }}
                                />
                            ))}
                        </svg>

                        {/* Center text */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center">
                                <p className="text-2xl font-bold">{data.length}</p>
                                <p className="text-xs text-muted-foreground">Assets</p>
                            </div>
                        </div>
                    </div>

                    {/* Legend */}
                    <div className="flex-1 space-y-2">
                        {segments.map((segment, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <div
                                    className="w-3 h-3 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: segment.color }}
                                />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">{segment.label}</p>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {segment.percentage.toFixed(1)}%
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
