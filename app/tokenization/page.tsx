"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { TokenCard } from "@/components/token-card";
import { Coins, Upload, Sparkles } from "lucide-react";

// Mock existing tokens
const existingTokens = [
    { id: "1", name: "Property Token", symbol: "PROP", supply: "1,000,000", balance: "50,000" },
    { id: "2", name: "Art Collection", symbol: "ART", supply: "10,000", balance: "500" },
    { id: "3", name: "Gold Reserve", symbol: "GOLD", supply: "500,000", balance: "10,000" },
    { id: "4", name: "Carbon Credits", symbol: "CARB", supply: "100,000", balance: "5,000" },
    { id: "5", name: "Real Estate Fund", symbol: "REF", supply: "2,000,000", balance: "100,000" },
    { id: "6", name: "Commodity Index", symbol: "CIDX", supply: "750,000", balance: "25,000" },
];

export default function TokenizationPage() {
    const [formData, setFormData] = useState({
        name: "",
        symbol: "",
        decimals: "9",
        initialSupply: "",
    });
    const [isCreating, setIsCreating] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsCreating(true);
        // Simulate token creation
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setIsCreating(false);
        setFormData({ name: "", symbol: "", decimals: "9", initialSupply: "" });
    };

    return (
        <DashboardLayout
            title="Asset Tokenization"
            subtitle="Create and manage tokenized real-world assets"
        >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Create Token Form */}
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-primary" />
                            Create New Token
                        </CardTitle>
                        <CardDescription>
                            Tokenize your real-world assets on Solana
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="text-sm font-medium mb-1.5 block">Token Name</label>
                                <Input
                                    placeholder="e.g. Property Token"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium mb-1.5 block">Symbol</label>
                                <Input
                                    placeholder="e.g. PROP"
                                    value={formData.symbol}
                                    onChange={(e) => setFormData({ ...formData, symbol: e.target.value.toUpperCase() })}
                                    maxLength={10}
                                    required
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium mb-1.5 block">Decimals</label>
                                <Input
                                    type="number"
                                    placeholder="9"
                                    value={formData.decimals}
                                    onChange={(e) => setFormData({ ...formData, decimals: e.target.value })}
                                    min="0"
                                    max="18"
                                    required
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium mb-1.5 block">Initial Supply</label>
                                <Input
                                    type="number"
                                    placeholder="e.g. 1000000"
                                    value={formData.initialSupply}
                                    onChange={(e) => setFormData({ ...formData, initialSupply: e.target.value })}
                                    min="1"
                                    required
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium mb-1.5 block">Metadata (Optional)</label>
                                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                                    <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                                    <p className="text-sm text-muted-foreground">
                                        Drop files here or click to upload
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        JSON, PNG, or JPG up to 10MB
                                    </p>
                                </div>
                            </div>
                            <Button
                                type="submit"
                                className="w-full gradient-primary text-white"
                                disabled={isCreating}
                            >
                                {isCreating ? (
                                    <>
                                        <span className="animate-spin mr-2">⟳</span>
                                        Creating Token...
                                    </>
                                ) : (
                                    <>
                                        <Coins className="w-4 h-4 mr-2" />
                                        Generate Token
                                    </>
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Existing Tokens Grid */}
                <div className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold">Your Tokens</h2>
                        <span className="text-sm text-muted-foreground">
                            {existingTokens.length} tokens
                        </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {existingTokens.map((token) => (
                            <TokenCard
                                key={token.id}
                                name={token.name}
                                symbol={token.symbol}
                                supply={token.supply}
                                balance={token.balance}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
