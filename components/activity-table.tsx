"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ArrowDownLeft, Coins, RefreshCw, Send } from "lucide-react";

type ActivityType = "mint" | "lend" | "repay" | "transfer" | "stake";

interface Activity {
    id: string;
    type: ActivityType;
    amount: string;
    asset: string;
    date: string;
    status: "completed" | "pending" | "failed";
}

interface ActivityTableProps {
    activities: Activity[];
    className?: string;
    showHeader?: boolean;
}

const typeConfig: Record<ActivityType, { icon: typeof Coins; label: string; color: string }> = {
    mint: { icon: Coins, label: "Mint", color: "bg-chart-1/10 text-chart-1" },
    lend: { icon: ArrowUpRight, label: "Lend", color: "bg-chart-2/10 text-chart-2" },
    repay: { icon: ArrowDownLeft, label: "Repay", color: "bg-chart-3/10 text-chart-3" },
    transfer: { icon: Send, label: "Transfer", color: "bg-chart-4/10 text-chart-4" },
    stake: { icon: RefreshCw, label: "Stake", color: "bg-chart-5/10 text-chart-5" },
};

const statusConfig = {
    completed: { variant: "success" as const, label: "Completed" },
    pending: { variant: "warning" as const, label: "Pending" },
    failed: { variant: "destructive" as const, label: "Failed" },
};

export function ActivityTable({ activities, className, showHeader = true }: ActivityTableProps) {
    return (
        <Card className={cn("overflow-hidden", className)}>
            {showHeader && (
                <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-base font-medium">Recent Activity</CardTitle>
                        <button className="text-sm text-primary hover:underline">View All</button>
                    </div>
                </CardHeader>
            )}
            <CardContent className={cn(!showHeader && "pt-6")}>
                <div className="space-y-3">
                    {activities.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                            <p>No recent activity</p>
                        </div>
                    ) : (
                        activities.map((activity) => {
                            const config = typeConfig[activity.type];
                            const status = statusConfig[activity.status];
                            const Icon = config.icon;

                            return (
                                <div
                                    key={activity.id}
                                    className="flex items-center gap-4 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                                >
                                    {/* Icon */}
                                    <div className={cn("p-2 rounded-lg", config.color)}>
                                        <Icon className="w-4 h-4" />
                                    </div>

                                    {/* Details */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <span className="font-medium text-sm">{config.label}</span>
                                            <span className="text-muted-foreground text-sm">{activity.asset}</span>
                                        </div>
                                        <p className="text-xs text-muted-foreground">{activity.date}</p>
                                    </div>

                                    {/* Amount */}
                                    <div className="text-right">
                                        <p className="font-medium text-sm">{activity.amount}</p>
                                        <Badge variant={status.variant} className="text-xs">
                                            {status.label}
                                        </Badge>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
