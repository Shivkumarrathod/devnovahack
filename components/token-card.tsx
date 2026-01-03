"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Coins, Eye, Plus, Send } from "lucide-react";

interface TokenCardProps {
    name: string;
    symbol: string;
    supply: string;
    balance?: string;
    icon?: string;
    className?: string;
    onView?: () => void;
    onAddToPool?: () => void;
    onTransfer?: () => void;
}

export function TokenCard({
    name,
    symbol,
    supply,
    balance,
    icon,
    className,
    onView,
    onAddToPool,
    onTransfer,
}: TokenCardProps) {
    return (
        <Card className={cn("card-hover", className)}>
            <CardContent className="p-5">
                <div className="flex items-start gap-4">
                    {/* Token Icon */}
                    <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0">
                        {icon ? (
                            <img src={icon} alt={name} className="w-8 h-8 rounded-full" />
                        ) : (
                            <Coins className="w-6 h-6 text-white" />
                        )}
                    </div>

                    {/* Token Info */}
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-foreground truncate">{name}</h3>
                            <span className="text-sm text-muted-foreground">${symbol}</span>
                        </div>
                        <div className="mt-1 space-y-0.5">
                            <p className="text-sm text-muted-foreground">
                                Supply: <span className="text-foreground font-medium">{supply}</span>
                            </p>
                            {balance && (
                                <p className="text-sm text-muted-foreground">
                                    Balance: <span className="text-foreground font-medium">{balance}</span>
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-4 pt-4 border-t border-border">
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
                        variant="ghost"
                        size="sm"
                        className="flex-1"
                        onClick={onAddToPool}
                    >
                        <Plus className="w-4 h-4 mr-1.5" />
                        Pool
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="flex-1"
                        onClick={onTransfer}
                    >
                        <Send className="w-4 h-4 mr-1.5" />
                        Send
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
