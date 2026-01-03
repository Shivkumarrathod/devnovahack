"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TokenCard } from "@/components/token-card";
import { Search, Filter, Grid, List, Coins } from "lucide-react";

// Mock tokens data
const userTokens = [
    { id: "1", name: "Property Token", symbol: "PROP", supply: "1,000,000", balance: "50,000", value: "$125,000" },
    { id: "2", name: "Art Collection", symbol: "ART", supply: "10,000", balance: "500", value: "$15,000" },
    { id: "3", name: "Gold Reserve", symbol: "GOLD", supply: "500,000", balance: "10,000", value: "$45,000" },
    { id: "4", name: "Carbon Credits", symbol: "CARB", supply: "100,000", balance: "5,000", value: "$8,500" },
    { id: "5", name: "Real Estate Fund", symbol: "REF", supply: "2,000,000", balance: "100,000", value: "$250,000" },
    { id: "6", name: "Commodity Index", symbol: "CIDX", supply: "750,000", balance: "25,000", value: "$62,500" },
    { id: "7", name: "Silver Reserve", symbol: "SLVR", supply: "200,000", balance: "8,000", value: "$22,000" },
    { id: "8", name: "Energy Credits", symbol: "ENRG", supply: "150,000", balance: "3,000", value: "$9,000" },
];

export default function TokensPage() {
    const [search, setSearch] = useState("");
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [sortBy, setSortBy] = useState<"name" | "balance" | "value">("value");

    const filteredTokens = userTokens
        .filter((token) =>
            token.name.toLowerCase().includes(search.toLowerCase()) ||
            token.symbol.toLowerCase().includes(search.toLowerCase())
        )
        .sort((a, b) => {
            if (sortBy === "name") return a.name.localeCompare(b.name);
            if (sortBy === "balance") return parseInt(b.balance.replace(/,/g, "")) - parseInt(a.balance.replace(/,/g, ""));
            return parseInt(b.value.replace(/[$,]/g, "")) - parseInt(a.value.replace(/[$,]/g, ""));
        });

    const totalValue = userTokens.reduce((sum, t) => sum + parseInt(t.value.replace(/[$,]/g, "")), 0);

    return (
        <DashboardLayout
            title="My Tokens"
            subtitle="View and manage your tokenized assets"
        >
            {/* Summary Card */}
            <Card className="mb-6 gradient-primary text-white">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-white/80 text-sm">Total Portfolio Value</p>
                            <p className="text-3xl font-bold">${totalValue.toLocaleString()}</p>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="text-right">
                                <p className="text-white/80 text-sm">Total Tokens</p>
                                <p className="text-xl font-bold">{userTokens.length}</p>
                            </div>
                            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
                                <Coins className="w-8 h-8" />
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search tokens..."
                        className="pl-9"
                    />
                </div>
                <div className="flex gap-2">
                    <Button
                        variant={sortBy === "value" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSortBy("value")}
                    >
                        By Value
                    </Button>
                    <Button
                        variant={sortBy === "balance" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSortBy("balance")}
                    >
                        By Balance
                    </Button>
                    <Button
                        variant={sortBy === "name" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSortBy("name")}
                    >
                        By Name
                    </Button>
                    <div className="border-l border-border pl-2 flex gap-1">
                        <Button
                            variant={viewMode === "grid" ? "default" : "ghost"}
                            size="icon"
                            className="h-9 w-9"
                            onClick={() => setViewMode("grid")}
                        >
                            <Grid className="w-4 h-4" />
                        </Button>
                        <Button
                            variant={viewMode === "list" ? "default" : "ghost"}
                            size="icon"
                            className="h-9 w-9"
                            onClick={() => setViewMode("list")}
                        >
                            <List className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            </div>

            {/* Tokens Grid/List */}
            {filteredTokens.length === 0 ? (
                <Card className="p-12 text-center">
                    <Coins className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">No tokens found</h3>
                    <p className="text-muted-foreground">Try adjusting your search or filters</p>
                </Card>
            ) : viewMode === "grid" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredTokens.map((token) => (
                        <TokenCard
                            key={token.id}
                            name={token.name}
                            symbol={token.symbol}
                            supply={token.supply}
                            balance={token.balance}
                        />
                    ))}
                </div>
            ) : (
                <Card>
                    <div className="divide-y divide-border">
                        {filteredTokens.map((token) => (
                            <div key={token.id} className="flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors">
                                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0">
                                    <Coins className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium">{token.name}</span>
                                        <Badge variant="outline">${token.symbol}</Badge>
                                    </div>
                                    <p className="text-sm text-muted-foreground">Supply: {token.supply}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-medium">{token.balance}</p>
                                    <p className="text-sm text-muted-foreground">{token.value}</p>
                                </div>
                                <Button variant="ghost" size="sm">View</Button>
                            </div>
                        ))}
                    </div>
                </Card>
            )}
        </DashboardLayout>
    );
}
