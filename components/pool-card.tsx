"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Landmark, TrendingUp, Eye, Plus, Minus } from "lucide-react";

interface PoolCardProps {
    name: string;
    tvl: string;
    apr: string;
    assetTypes: string[];
    status?: "active" | "paused" | "closed";
    className?: string;
    onView?: () => void;
    onContribute?: () => void;
    onWithdraw?: () => void;
}

export function PoolCard({
    name,
    tvl,
    apr,
    assetTypes,
    status = "active",
    className,
    onView,
    onContribute,
    onWithdraw,
}: PoolCardProps) {
    const statusConfig = {
        active: { variant: "success" as const, label: "Active" },
        paused: { variant: "warning" as const, label: "Paused" },
        closed: { variant: "muted" as const, label: "Closed" },
    };

    const statusInfo = statusConfig[status];

    return (
        <Card className={cn("card-hover", className)}>
            <CardContent className="p-5">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Landmark className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-foreground">{name}</h3>
                            <Badge variant={statusInfo.variant} className="mt-1">
                                {statusInfo.label}
                            </Badge>
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-muted/50">
                        <p className="text-xs text-muted-foreground mb-1">Total Value Locked</p>
                        <p className="text-lg font-bold text-foreground">{tvl}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/50">
                        <div className="flex items-center gap-1 mb-1">
                            <TrendingUp className="w-3 h-3 text-success" />
                            <p className="text-xs text-muted-foreground">APR</p>
                        </div>
                        <p className="text-lg font-bold text-success">{apr}</p>
                    </div>
                </div>

                {/* Asset Types */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                    {assetTypes.map((asset, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                            {asset}
                        </Badge>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-4 border-t border-border">
                    <Button
                        variant="ghost"
                        size="sm"
                        className="flex-1"
                        onClick={onView}
                    >
                        <Eye className="w-4 h-4 mr-1.5" />
                        View
                    </Button>
                    <Button
                        variant="default"
                        size="sm"
                        className="flex-1"
                        onClick={onContribute}
                        disabled={status !== "active"}
                    >
                        <Plus className="w-4 h-4 mr-1.5" />
                        Contribute
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={onWithdraw}
                    >
                        <Minus className="w-4 h-4 mr-1.5" />
                        Withdraw
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
