"use client";

import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    HelpCircle,
    Book,
    MessageCircle,
    Mail,
    ExternalLink,
    FileText,
    Code,
    Video,
    ChevronRight
} from "lucide-react";

const resources = [
    {
        icon: Book,
        title: "Documentation",
        description: "Complete guides and API reference",
        href: "#",
    },
    {
        icon: Video,
        title: "Video Tutorials",
        description: "Step-by-step walkthrough videos",
        href: "#",
    },
    {
        icon: Code,
        title: "Developer API",
        description: "Integrate with our platform",
        href: "#",
    },
    {
        icon: FileText,
        title: "FAQ",
        description: "Frequently asked questions",
        href: "#",
    },
];

const faqs = [
    {
        question: "How do I tokenize an asset?",
        answer: "Navigate to the Asset Tokenization page, fill in the token details, and click 'Generate Token'. You'll need to connect your Solana wallet first.",
    },
    {
        question: "What are the fees for lending?",
        answer: "Lending fees vary by pool and range from 0.1% to 0.5% of the transaction value. Platform fees are clearly displayed before confirming any transaction.",
    },
    {
        question: "How do I withdraw from a pool?",
        answer: "Go to Lending Pools, find your pool, and click 'Withdraw'. You can withdraw up to your contributed amount minus any active loans.",
    },
    {
        question: "Is my wallet secure?",
        answer: "We never store your private keys. All transactions are signed locally in your wallet (Phantom, Solflare, etc.) before being submitted to the blockchain.",
    },
];

export default function SupportPage() {
    return (
        <DashboardLayout
            title="Support"
            subtitle="Get help and find resources"
        >
            <div className="max-w-4xl space-y-6">
                {/* Search */}
                <Card className="gradient-primary text-white overflow-hidden">
                    <CardContent className="p-8">
                        <h2 className="text-2xl font-bold mb-2">How can we help you?</h2>
                        <p className="text-white/80 mb-4">Search our knowledge base or browse topics below</p>
                        <div className="relative max-w-xl">
                            <Input
                                placeholder="Search for help..."
                                className="bg-white/20 border-white/30 text-white placeholder:text-white/60 pr-20"
                            />
                            <Button className="absolute right-1 top-1 h-8 bg-white text-primary hover:bg-white/90">
                                Search
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Resources */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {resources.map((resource) => (
                        <Card key={resource.title} className="card-hover cursor-pointer">
                            <CardContent className="p-5">
                                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                                    <resource.icon className="w-5 h-5 text-primary" />
                                </div>
                                <h3 className="font-medium mb-1">{resource.title}</h3>
                                <p className="text-sm text-muted-foreground mb-3">{resource.description}</p>
                                <div className="flex items-center text-sm text-primary">
                                    Learn more <ExternalLink className="w-3 h-3 ml-1" />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* FAQs */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <HelpCircle className="w-5 h-5 text-primary" />
                            Frequently Asked Questions
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {faqs.map((faq, i) => (
                            <div key={i} className="p-4 rounded-lg bg-muted/50">
                                <h4 className="font-medium mb-2">{faq.question}</h4>
                                <p className="text-sm text-muted-foreground">{faq.answer}</p>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Contact */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <MessageCircle className="w-5 h-5 text-primary" />
                                Live Chat
                            </CardTitle>
                            <CardDescription>Chat with our support team</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                Our team is available Monday to Friday, 9am to 6pm EST.
                            </p>
                            <Button className="w-full">
                                Start Chat
                                <ChevronRight className="w-4 h-4 ml-1" />
                            </Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Mail className="w-5 h-5 text-primary" />
                                Email Support
                            </CardTitle>
                            <CardDescription>Send us a message</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                We typically respond within 24 hours.
                            </p>
                            <Button variant="outline" className="w-full">
                                support@solanafinance.io
                                <ExternalLink className="w-4 h-4 ml-1" />
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
