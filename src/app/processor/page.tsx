
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building, FileText, History, ShieldCheck } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getProcessorDashboardData } from "@/services/data";
import { useEffect, useState } from "react";

type ProcessorDashboardData = Awaited<ReturnType<typeof getProcessorDashboardData>>;

export default function ProcessorDashboardPage() {
  const [data, setData] = useState<ProcessorDashboardData | null>(null);

  useEffect(() => {
    getProcessorDashboardData().then(setData);
  }, []);

  if (!data) {
    return <div>Loading...</div>
  }

  const { stats, recentLogs } = data;

  return (
    <div>
      <PageHeader
        title="Processing Nexus"
        description="A secure, high-tech facility for instruction-based data processing."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Link href="/processor/agreements">
            <StatCard title="Active Fiduciaries" value={stats.activeFiduciaries} icon={<Building />} description="View All Agreements" />
        </Link>
         <Link href="/processor/agreements">
            <StatCard title="Processing Instructions" value={stats.processingInstructions} icon={<FileText />} description="From Active DPAs" />
        </Link>
         <Link href="/processor/logs">
            <StatCard title="Events Processed Today" value={stats.eventsToday} icon={<History />} description="View Audit Logs" />
        </Link>
         <Link href="/processor/security">
            <StatCard title="Security Incidents" value={stats.securityIncidents} icon={<ShieldCheck className="text-green-500" />} description="Security Overview" />
        </Link>
      </div>

       <div className="mt-6">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Recent Processing Logs</CardTitle>
                    <CardDescription>A real-time feed of the latest data processing events.</CardDescription>
                </div>
                <Button asChild variant="outline">
                    <Link href="/processor/logs">View All Logs</Link>
                </Button>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Fiduciary</TableHead>
                            <TableHead>Event</TableHead>
                            <TableHead>Timestamp</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {recentLogs.map((log) => (
                            <TableRow key={log.id}>
                                <TableCell className="font-medium">{log.fiduciary}</TableCell>
                                <TableCell><Badge variant="secondary">{log.event}</Badge></TableCell>
                                <TableCell>{new Date(log.timestamp).toLocaleString()}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
