"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PoolCard } from "@/components/pool-card";
import { Landmark, Plus, TrendingUp } from "lucide-react";

// Mock pools data
const activePools = [
    { id: "1", name: "USDC Lending Pool", tvl: "$2.5M", apr: "8.5%", assetTypes: ["USDC", "SOL"], status: "active" as const },
    { id: "2", name: "Real Estate Pool", tvl: "$1.8M", apr: "12.3%", assetTypes: ["PROP", "REF"], status: "active" as const },
    { id: "3", name: "Commodities Pool", tvl: "$890K", apr: "6.8%", assetTypes: ["GOLD", "CARB"], status: "active" as const },
    { id: "4", name: "Art Collateral Pool", tvl: "$450K", apr: "15.2%", assetTypes: ["ART", "NFT"], status: "active" as const },
    { id: "5", name: "SOL Staking Pool", tvl: "$3.2M", apr: "5.5%", assetTypes: ["SOL"], status: "paused" as const },
    { id: "6", name: "Legacy Pool", tvl: "$120K", apr: "0%", assetTypes: ["LEGACY"], status: "closed" as const },
];

export default function PoolsPage() {
    const [activeTab, setActiveTab] = useState("active");
    const [formData, setFormData] = useState({
        name: "",
        targetTvl: "",
        minApr: "",
        assetTypes: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle pool creation
        console.log("Creating pool:", formData);
    };

    return (
        <DashboardLayout
            title="Lending Pools"
            subtitle="Manage and contribute to lending pools"
        >
            <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="mb-6">
                    <TabsTrigger value="active">Active Pools</TabsTrigger>
                    <TabsTrigger value="create">Create Pool</TabsTrigger>
                </TabsList>

                <TabsContent value="active">
                    {/* Pool Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <Card className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    <Landmark className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Total Pools</p>
                                    <p className="text-xl font-bold">{activePools.length}</p>
                                </div>
                            </div>
                        </Card>
                        <Card className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-success/10">
                                    <TrendingUp className="w-5 h-5 text-success" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Combined TVL</p>
                                    <p className="text-xl font-bold">$8.97M</p>
                                </div>
                            </div>
                        </Card>
                        <Card className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-chart-3/10">
                                    <TrendingUp className="w-5 h-5 text-chart-3" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Avg APR</p>
                                    <p className="text-xl font-bold">9.7%</p>
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* Pools Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {activePools.map((pool) => (
                            <PoolCard
                                key={pool.id}
                                name={pool.name}
                                tvl={pool.tvl}
                                apr={pool.apr}
                                assetTypes={pool.assetTypes}
                                status={pool.status}
                            />
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="create">
                    <div className="max-w-2xl">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Plus className="w-5 h-5 text-primary" />
                                    Create New Lending Pool
                                </CardTitle>
                                <CardDescription>
                                    Set up a new lending pool with custom parameters
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-sm font-medium mb-1.5 block">Pool Name</label>
                                            <Input
                                                placeholder="e.g. USDC Lending Pool"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium mb-1.5 block">Target TVL</label>
                                            <Input
                                                type="number"
                                                placeholder="e.g. 1000000"
                                                value={formData.targetTvl}
                                                onChange={(e) => setFormData({ ...formData, targetTvl: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium mb-1.5 block">Minimum APR (%)</label>
                                            <Input
                                                type="number"
                                                step="0.1"
                                                placeholder="e.g. 5.5"
                                                value={formData.minApr}
                                                onChange={(e) => setFormData({ ...formData, minApr: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium mb-1.5 block">Accepted Assets</label>
                                            <Input
                                                placeholder="e.g. USDC, SOL, PROP"
                                                value={formData.assetTypes}
                                                onChange={(e) => setFormData({ ...formData, assetTypes: e.target.value })}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="pt-4">
                                        <Button type="submit" className="gradient-primary text-white">
                                            <Landmark className="w-4 h-4 mr-2" />
                                            Create Pool
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>
            </Tabs>
        </DashboardLayout>
    );
}
