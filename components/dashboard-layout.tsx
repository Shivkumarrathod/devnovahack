"use client";

import { Sidebar } from "@/components/sidebar";
import { TopHeader } from "@/components/top-header";

interface DashboardLayoutProps {
    children: React.ReactNode;
    title?: string;
    subtitle?: string;
}

export function DashboardLayout({ children, title, subtitle }: DashboardLayoutProps) {
    return (
        <div className="min-h-screen bg-background">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="ml-[260px] transition-all duration-300">
                <TopHeader title={title} subtitle={subtitle} />

                <main className="p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
