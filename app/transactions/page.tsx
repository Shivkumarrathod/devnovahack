"use client";

import { DashboardLayout } from "@/components/dashboard-layout";
import { DataTable } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRightLeft, Download, Filter } from "lucide-react";

// Mock transaction data
const transactions = [
    { id: "1", date: "2024-01-03 14:32", type: "Mint", asset: "Property Token (PROP)", amount: "+10,000 PROP", status: "completed" },
    { id: "2", date: "2024-01-03 12:15", type: "Transfer", asset: "Art Collection (ART)", amount: "-500 ART", status: "completed" },
    { id: "3", date: "2024-01-03 10:45", type: "Stake", asset: "SOL Staking Pool", amount: "+1,000 SOL", status: "pending" },
    { id: "4", date: "2024-01-02 18:20", type: "Lend", asset: "USDC Pool", amount: "+$5,000", status: "completed" },
    { id: "5", date: "2024-01-02 15:10", type: "Repay", asset: "USDC Pool", amount: "-$2,500", status: "completed" },
    { id: "6", date: "2024-01-02 09:30", type: "Mint", asset: "Gold Reserve (GOLD)", amount: "+5,000 GOLD", status: "completed" },
    { id: "7", date: "2024-01-01 20:45", type: "Transfer", asset: "Carbon Credits (CARB)", amount: "-1,000 CARB", status: "failed" },
    { id: "8", date: "2024-01-01 16:00", type: "Stake", asset: "Real Estate Fund (REF)", amount: "+25,000 REF", status: "completed" },
    { id: "9", date: "2024-01-01 11:30", type: "Lend", asset: "Commodities Pool", amount: "+$10,000", status: "completed" },
    { id: "10", date: "2023-12-31 22:15", type: "Mint", asset: "Energy Credits (ENRG)", amount: "+3,000 ENRG", status: "completed" },
    { id: "11", date: "2023-12-31 14:45", type: "Transfer", asset: "Silver Reserve (SLVR)", amount: "+2,000 SLVR", status: "completed" },
    { id: "12", date: "2023-12-30 19:20", type: "Repay", asset: "Real Estate Pool", amount: "-$15,000", status: "completed" },
];

const statusVariants = {
    completed: "success",
    pending: "warning",
    failed: "destructive",
} as const;

const typeColors = {
    Mint: "bg-chart-1/10 text-chart-1",
    Transfer: "bg-chart-4/10 text-chart-4",
    Stake: "bg-chart-5/10 text-chart-5",
    Lend: "bg-chart-2/10 text-chart-2",
    Repay: "bg-chart-3/10 text-chart-3",
} as const;

export default function TransactionsPage() {
    const columns = [
        {
            key: "date",
            header: "Date",
            sortable: true,
            className: "whitespace-nowrap",
        },
        {
            key: "type",
            header: "Type",
            sortable: true,
            render: (item: typeof transactions[0]) => (
                <Badge className={typeColors[item.type as keyof typeof typeColors]}>
                    {item.type}
                </Badge>
            ),
        },
        {
            key: "asset",
            header: "Asset",
            sortable: true,
        },
        {
            key: "amount",
            header: "Amount",
            sortable: true,
            render: (item: typeof transactions[0]) => (
                <span className={item.amount.startsWith("+") ? "text-success font-medium" : "text-destructive font-medium"}>
                    {item.amount}
                </span>
            ),
        },
        {
            key: "status",
            header: "Status",
            sortable: true,
            render: (item: typeof transactions[0]) => (
                <Badge variant={statusVariants[item.status as keyof typeof statusVariants]}>
                    {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                </Badge>
            ),
        },
    ];

    return (
        <DashboardLayout
            title="Transactions"
            subtitle="View your complete transaction history"
        >
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Card className="p-4">
                    <p className="text-sm text-muted-foreground">Total Transactions</p>
                    <p className="text-2xl font-bold">{transactions.length}</p>
                </Card>
                <Card className="p-4">
                    <p className="text-sm text-muted-foreground">Completed</p>
                    <p className="text-2xl font-bold text-success">
                        {transactions.filter((t) => t.status === "completed").length}
                    </p>
                </Card>
                <Card className="p-4">
                    <p className="text-sm text-muted-foreground">Pending</p>
                    <p className="text-2xl font-bold text-warning">
                        {transactions.filter((t) => t.status === "pending").length}
                    </p>
                </Card>
                <Card className="p-4">
                    <p className="text-sm text-muted-foreground">Failed</p>
                    <p className="text-2xl font-bold text-destructive">
                        {transactions.filter((t) => t.status === "failed").length}
                    </p>
                </Card>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-2 mb-4">
                <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filters
                </Button>
                <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                </Button>
            </div>

            {/* Table */}
            <DataTable
                data={transactions}
                columns={columns}
                pageSize={10}
                searchPlaceholder="Search transactions..."
            />
        </DashboardLayout>
    );
}
