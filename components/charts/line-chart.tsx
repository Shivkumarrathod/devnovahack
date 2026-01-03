"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface DataPoint {
    label: string;
    value: number;
}

interface LineChartProps {
    title: string;
    data: DataPoint[];
    className?: string;
    height?: number;
}

export function LineChart({ title, data, className, height = 200 }: LineChartProps) {
    if (data.length === 0) return null;

    const maxValue = Math.max(...data.map((d) => d.value));
    const minValue = Math.min(...data.map((d) => d.value));
    const range = maxValue - minValue || 1;

    const points = data.map((d, i) => {
        const x = (i / (data.length - 1)) * 100;
        const y = 100 - ((d.value - minValue) / range) * 80 - 10;
        return `${x},${y}`;
    }).join(" ");

    const areaPoints = `0,100 ${points} 100,100`;

    return (
        <Card className={cn("overflow-hidden", className)}>
            <CardHeader className="pb-2">
                <CardTitle className="text-base font-medium">{title}</CardTitle>
            </CardHeader>
            <CardContent className="pb-4">
                <div style={{ height }} className="relative">
                    <svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        className="w-full h-full"
                    >
                        {/* Gradient definition */}
                        <defs>
                            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#4E9AF1" />
                                <stop offset="100%" stopColor="#00D1B2" />
                            </linearGradient>
                            <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#4E9AF1" stopOpacity="0.3" />
                                <stop offset="100%" stopColor="#4E9AF1" stopOpacity="0" />
                            </linearGradient>
                        </defs>

                        {/* Grid lines */}
                        {[0, 25, 50, 75, 100].map((y) => (
                            <line
                                key={y}
                                x1="0"
                                y1={y}
                                x2="100"
                                y2={y}
                                stroke="currentColor"
                                strokeOpacity="0.1"
                                strokeWidth="0.3"
                            />
                        ))}

                        {/* Area fill */}
                        <polygon
                            points={areaPoints}
                            fill="url(#areaGradient)"
                        />

                        {/* Line */}
                        <polyline
                            points={points}
                            fill="none"
                            stroke="url(#lineGradient)"
                            strokeWidth="0.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />

                        {/* Data points */}
                        {data.map((d, i) => {
                            const x = (i / (data.length - 1)) * 100;
                            const y = 100 - ((d.value - minValue) / range) * 80 - 10;
                            return (
                                <circle
                                    key={i}
                                    cx={x}
                                    cy={y}
                                    r="1.5"
                                    fill="#4E9AF1"
                                    className="opacity-0 hover:opacity-100 transition-opacity"
                                />
                            );
                        })}
                    </svg>

                    {/* X-axis labels */}
                    <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-muted-foreground px-1">
                        {data.filter((_, i) => i % Math.ceil(data.length / 5) === 0 || i === data.length - 1).map((d, i) => (
                            <span key={i}>{d.label}</span>
                        ))}
                    </div>
                </div>

                {/* Stats */}
                <div className="flex justify-between mt-4 pt-4 border-t border-border">
                    <div>
                        <p className="text-xs text-muted-foreground">Min</p>
                        <p className="text-sm font-medium">${minValue.toLocaleString()}</p>
                    </div>
                    <div className="text-center">
                        <p className="text-xs text-muted-foreground">Avg</p>
                        <p className="text-sm font-medium">
                            ${Math.round(data.reduce((sum, d) => sum + d.value, 0) / data.length).toLocaleString()}
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-muted-foreground">Max</p>
                        <p className="text-sm font-medium">${maxValue.toLocaleString()}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
