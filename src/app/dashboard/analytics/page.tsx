
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDown, ArrowUp, Bot, Target, AlertTriangle } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button";
import { getFiduciaryAnalyticsData } from "@/services/data";
import { useEffect, useState } from "react";

type FiduciaryAnalyticsData = Awaited<ReturnType<typeof getFiduciaryAnalyticsData>>;

const chartConfig = {
  rate: {
    label: "Consent Rate",
    color: "hsl(var(--primary))",
  },
};

export default function FiduciaryAnalyticsPage() {
    const [data, setData] = useState<FiduciaryAnalyticsData | null>(null);

    useEffect(() => {
        getFiduciaryAnalyticsData().then(setData);
    }, []);

    if (!data) {
        return <div>Loading...</div>;
    }

    const { stats, consentTrendData, dsrBreakdownData, insights } = data;

    return (
        <div>
            <PageHeader
                title="Compliance Analytics"
                description="Monitor compliance metrics and anticipate risks."
            />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard title="Compliance Score" value={stats.complianceScore} icon={<Target className="text-green-500" />} description={stats.complianceScoreDesc} />
                <StatCard title="Consent Rate" value={stats.consentRate} icon={<ArrowUp className="text-green-500" />} description={stats.consentRateChange} />
                <StatCard title="Overdue DSRs" value={stats.overdueDsrs} icon={<AlertTriangle className="text-destructive" />} description={stats.overdueDsrsDesc} />
                <StatCard title="Avg. DSR Response Time" value={stats.avgResponseTime} icon={<ArrowDown className="text-yellow-500" />} description={stats.avgResponseTimeChange} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Consent Rate Trend</CardTitle>
                        <CardDescription>Consent rate over the last 6 months.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <ChartContainer config={chartConfig} className="h-[300px] w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={consentTrendData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                                <CartesianGrid vertical={false} />
                                <XAxis
                                dataKey="month"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                />
                                <YAxis tickFormatter={(value) => `${value}%`} />
                                <Tooltip content={<ChartTooltipContent indicator="dot" />} />
                                <Line type="monotone" dataKey="rate" stroke="var(--color-rate)" strokeWidth={2} dot={true} />
                            </LineChart>
                          </ResponsiveContainer>
                        </ChartContainer>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>DSR Request Breakdown</CardTitle>
                        <CardDescription>Distribution of data subject requests by type.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ChartContainer config={{}} className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height={300}>
                                <PieChart>
                                    <Tooltip content={<ChartTooltipContent hideLabel />} />
                                    <Pie data={dsrBreakdownData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                                        {dsrBreakdownData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.fill} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>
            
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Bot /> AI-Powered Insights & Predictions</CardTitle>
                <CardDescription>Proactive alerts and recommendations from our compliance AI.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Dialog>
                  <DialogTrigger asChild>
                     <Alert variant="destructive" className="cursor-pointer hover:border-destructive/50 transition-colors">
                        <AlertTriangle className="h-4 w-4" />
                        <div className="flex justify-between items-center w-full">
                            <div>
                               <AlertTitle>{insights.risk.title}</AlertTitle>
                               <AlertDescription>{insights.risk.description}</AlertDescription>
                            </div>
                            <Button variant="ghost" size="sm">View Details</Button>
                        </div>
                    </Alert>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-2xl">
                      <DialogHeader>
                          <DialogTitle>{insights.risk.dialog.title}</DialogTitle>
                          <DialogDescription>{insights.risk.dialog.description}</DialogDescription>
                      </DialogHeader>
                      <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: insights.risk.dialog.contentHtml }}/>
                  </DialogContent>
                </Dialog>

                <Dialog>
                    <DialogTrigger asChild>
                       <Alert className="cursor-pointer hover:border-primary/50 transition-colors">
                          <Bot className="h-4 w-4" />
                           <div className="flex justify-between items-center w-full">
                               <div>
                                  <AlertTitle>{insights.opportunity.title}</AlertTitle>
                                  <AlertDescription>{insights.opportunity.description}</AlertDescription>
                               </div>
                               <Button variant="ghost" size="sm">View Details</Button>
                           </div>
                        </Alert>
                    </DialogTrigger>
                     <DialogContent className="sm:max-w-2xl">
                      <DialogHeader>
                          <DialogTitle>{insights.opportunity.dialog.title}</DialogTitle>
                          <DialogDescription>{insights.opportunity.dialog.description}</DialogDescription>
                      </DialogHeader>
                      <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: insights.opportunity.dialog.contentHtml }}/>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
        </div>
    )
}
