"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useSolana } from "@/components/solana-provider";
import {
    User,
    Bell,
    Wallet,
    Palette,
    Shield,
    Sun,
    Moon,
    Check,
    Copy
} from "lucide-react";
import { useEffect } from "react";

export default function SettingsPage() {
    const { selectedAccount, isConnected } = useSolana();
    const [copied, setCopied] = useState(false);
    const [theme, setTheme] = useState<"light" | "dark">("dark");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const stored = localStorage.getItem("theme") as "light" | "dark" | null;
        if (stored) {
            setTheme(stored);
        }
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === "dark" ? "light" : "dark";
        setTheme(newTheme);
        localStorage.setItem("theme", newTheme);
        if (newTheme === "dark") {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    };

    const [notifications, setNotifications] = useState({
        transactions: true,
        poolUpdates: true,
        priceAlerts: false,
        newsletter: false,
    });

    const copyAddress = () => {
        if (selectedAccount) {
            navigator.clipboard.writeText(selectedAccount.address);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <DashboardLayout
            title="Settings"
            subtitle="Manage your account and preferences"
        >
            <div className="max-w-4xl space-y-6">
                {/* Profile Section */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <User className="w-5 h-5 text-primary" />
                            Profile
                        </CardTitle>
                        <CardDescription>Your account information</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium mb-1.5 block">Display Name</label>
                                <Input placeholder="Enter your name" defaultValue="Solana User" />
                            </div>
                            <div>
                                <label className="text-sm font-medium mb-1.5 block">Email</label>
                                <Input type="email" placeholder="your@email.com" />
                            </div>
                        </div>
                        <Button>Save Changes</Button>
                    </CardContent>
                </Card>

                {/* Wallet & Network */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Wallet className="w-5 h-5 text-primary" />
                            Wallet & Network
                        </CardTitle>
                        <CardDescription>Connected wallet and network settings</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                            <div>
                                <p className="text-sm text-muted-foreground">Connected Wallet</p>
                                {isConnected && selectedAccount ? (
                                    <div className="flex items-center gap-2 mt-1">
                                        <code className="text-sm font-mono">{selectedAccount.address}</code>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-6 w-6"
                                            onClick={copyAddress}
                                        >
                                            {copied ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
                                        </Button>
                                    </div>
                                ) : (
                                    <p className="text-sm mt-1">No wallet connected</p>
                                )}
                            </div>
                            <Badge variant={isConnected ? "success" : "muted"}>
                                {isConnected ? "Connected" : "Disconnected"}
                            </Badge>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                            <div>
                                <p className="text-sm text-muted-foreground">Network</p>
                                <p className="font-medium mt-1">Solana Mainnet</p>
                            </div>
                            <Badge variant="outline">Mainnet-beta</Badge>
                        </div>
                    </CardContent>
                </Card>

                {/* Notifications */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Bell className="w-5 h-5 text-primary" />
                            Notifications
                        </CardTitle>
                        <CardDescription>Manage your notification preferences</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {Object.entries(notifications).map(([key, value]) => (
                            <div key={key} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                                <div>
                                    <p className="font-medium capitalize">{key.replace(/([A-Z])/g, " $1")}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {key === "transactions" && "Get notified about transaction status"}
                                        {key === "poolUpdates" && "Updates about your lending pools"}
                                        {key === "priceAlerts" && "Price movement alerts for your tokens"}
                                        {key === "newsletter" && "Weekly digest and platform updates"}
                                    </p>
                                </div>
                                <button
                                    onClick={() => setNotifications({ ...notifications, [key]: !value })}
                                    className={`relative w-11 h-6 rounded-full transition-colors ${value ? "bg-primary" : "bg-muted"
                                        }`}
                                >
                                    <span
                                        className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${value ? "translate-x-6" : "translate-x-1"
                                            }`}
                                    />
                                </button>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Appearance */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Palette className="w-5 h-5 text-primary" />
                            Appearance
                        </CardTitle>
                        <CardDescription>Customize the look and feel</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                            <div className="flex items-center gap-3">
                                {mounted && theme === "dark" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                                <div>
                                    <p className="font-medium">Theme</p>
                                    <p className="text-sm text-muted-foreground">
                                        {mounted ? (theme === "dark" ? "Dark mode" : "Light mode") : "Loading..."}
                                    </p>
                                </div>
                            </div>
                            <Button variant="outline" onClick={toggleTheme}>
                                Switch to {theme === "dark" ? "Light" : "Dark"}
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Security */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Shield className="w-5 h-5 text-primary" />
                            Security
                        </CardTitle>
                        <CardDescription>Security and privacy settings</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <Button variant="outline" className="w-full justify-start">
                            Enable Two-Factor Authentication
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                            Export Account Data
                        </Button>
                        <Button variant="outline" className="w-full justify-start text-destructive hover:text-destructive">
                            Delete Account
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
}
