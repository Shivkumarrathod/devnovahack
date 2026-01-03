"use client";

import { DashboardLayout } from "@/components/dashboard-layout";
import { StatCard } from "@/components/ui/stat-card";
import { LineChart } from "@/components/charts/line-chart";
import { PieChart } from "@/components/charts/pie-chart";
import { ActivityTable } from "@/components/activity-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useSolana } from "@/components/solana-provider";
import { Coins, TrendingUp, Landmark, ArrowRightLeft, Plus, Eye, Wallet } from "lucide-react";

// Mock data
const lineChartData = [
  { label: "Jan", value: 12000 },
  { label: "Feb", value: 15000 },
  { label: "Mar", value: 14000 },
  { label: "Apr", value: 18000 },
  { label: "May", value: 22000 },
  { label: "Jun", value: 25000 },
  { label: "Jul", value: 28000 },
  { label: "Aug", value: 32000 },
  { label: "Sep", value: 35000 },
  { label: "Oct", value: 38000 },
  { label: "Nov", value: 42000 },
  { label: "Dec", value: 48000 },
];

const pieChartData = [
  { label: "Real Estate", value: 45, color: "#4E9AF1" },
  { label: "Commodities", value: 25, color: "#00D1B2" },
  { label: "Securities", value: 20, color: "#8B5CF6" },
  { label: "Art & Collectibles", value: 10, color: "#F59E0B" },
];

const recentActivities = [
  { id: "1", type: "mint" as const, amount: "10,000 TOK", asset: "PropertyToken", date: "2 minutes ago", status: "completed" as const },
  { id: "2", type: "lend" as const, amount: "$5,000", asset: "USDC Pool", date: "15 minutes ago", status: "completed" as const },
  { id: "3", type: "transfer" as const, amount: "500 ART", asset: "ArtToken", date: "1 hour ago", status: "pending" as const },
  { id: "4", type: "repay" as const, amount: "$2,500", asset: "USDC Pool", date: "3 hours ago", status: "completed" as const },
  { id: "5", type: "stake" as const, amount: "1,000 SOL", asset: "Staking Pool", date: "5 hours ago", status: "completed" as const },
];

export default function Home() {
  const { selectedAccount, isConnected } = useSolana();

  const userName = isConnected && selectedAccount
    ? `${selectedAccount.address.slice(0, 4)}...${selectedAccount.address.slice(-4)}`
    : "Guest";

  return (
    <DashboardLayout
      title={`Welcome Back, ${userName}`}
      subtitle="Here's what's happening with your assets today"
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Total Assets Tokenized"
          value="24"
          change={12}
          changeLabel="vs last month"
          icon={Coins}
        />
        <StatCard
          title="Total Value Locked"
          value="$1.2M"
          change={8.5}
          changeLabel="vs last month"
          icon={TrendingUp}
        />
        <StatCard
          title="Total Loans Issued"
          value="156"
          change={-2.3}
          changeLabel="vs last month"
          icon={Landmark}
        />
        <StatCard
          title="Pending Transactions"
          value="3"
          change={0}
          changeLabel="active now"
          icon={ArrowRightLeft}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <LineChart
          title="Value Growth Over Time"
          data={lineChartData}
          height={220}
        />
        <PieChart
          title="Token Distribution by Category"
          data={pieChartData}
        />
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <ActivityTable activities={recentActivities} />
        </div>

        {/* Quick Actions */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-base font-medium mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button className="w-full justify-start" variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Create New Token
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Landmark className="w-4 h-4 mr-2" />
                Add to Pool
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Eye className="w-4 h-4 mr-2" />
                View Wallet
              </Button>
              {!isConnected && (
                <Button className="w-full justify-start gradient-primary text-white">
                  <Wallet className="w-4 h-4 mr-2" />
                  Connect Wallet
                </Button>
              )}
            </div>

            {/* Network Status */}
            <div className="mt-6 pt-6 border-t border-border">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Network Status</span>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                  <span className="text-sm font-medium text-success">Solana Mainnet</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}