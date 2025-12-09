
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building, Users, DollarSign, Activity } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Pie, PieChart } from 'recharts';
import { getAdminAnalyticsData } from "@/services/data";
import { useEffect, useState } from "react";

const chartConfig = {
    mrr: {
      label: "MRR",
      color: "hsl(var(--primary))",
    },
};

type AdminAnalyticsData = Awaited<ReturnType<typeof getAdminAnalyticsData>>;

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<AdminAnalyticsData | null>(null);

  useEffect(() => {
    getAdminAnalyticsData().then(setData);
  }, []);

  if (!data) {
    return <div>Loading...</div>;
  }

  const { stats, mrrData, planDistributionData } = data;

  return (
    <div>
      <PageHeader
        title="Platform Analytics"
        description="Global metrics and performance indicators for Stacia TrustFlow."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total MRR" value={stats.totalMrr} icon={<DollarSign />} description={stats.mrrChange} />
        <StatCard title="Active Businesses" value={stats.activeBusinesses} icon={<Building />} description={stats.newBusinesses} />
        <StatCard title="Total End Users" value={stats.totalEndUsers} icon={<Users />} description={stats.newUsers} />
        <StatCard title="API Requests Today" value={stats.apiRequests} icon={<Activity />} description={stats.apiSuccessRate} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mt-6">
        <Card className="lg:col-span-3">
            <CardHeader>
                <CardTitle>Monthly Recurring Revenue (MRR)</CardTitle>
                <CardDescription>Track the growth of subscription revenue over time.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px] w-full">
                    <AreaChart
                        data={mrrData}
                        margin={{
                            left: -20,
                            right: 20,
                        }}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis
                        dataKey="month"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={8}
                        />
                        <YAxis
                        tickFormatter={(value) => `$${Number(value) / 1000}k`}
                        tickLine={false}
                        axisLine={false}
                        tickMargin={8}
                        />
                        <Tooltip content={<ChartTooltipContent indicator="dot" />} />
                        <Area
                            dataKey="mrr"
                            type="natural"
                            fill="var(--color-mrr)"
                            fillOpacity={0.3}
                            stroke="var(--color-mrr)"
                        />
                    </AreaChart>
                </ChartContainer>
            </CardContent>
        </Card>
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Plan Distribution</CardTitle>
                <CardDescription>Breakdown of businesses by subscription plan.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={{}} className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Tooltip content={<ChartTooltipContent hideLabel />} />
                            <Pie data={planDistributionData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                                {planDistributionData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
