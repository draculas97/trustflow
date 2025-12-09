
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building, Users, ListChecks, LifeBuoy } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getAdminDashboardData } from "@/services/data";
import { useEffect, useState } from "react";

type AdminDashboardData = Awaited<ReturnType<typeof getAdminDashboardData>>;

export default function AdminDashboardPage() {
  const [data, setData] = useState<AdminDashboardData | null>(null);

  useEffect(() => {
    getAdminDashboardData().then(setData);
  }, []);

  if (!data) {
    return <div>Loading...</div>;
  }
  
  const { stats, recentSignups, systemStatus } = data;

  return (
    <div>
      <PageHeader
        title="Admin Dashboard"
        description="A comprehensive overview of the Stacia TrustFlow platform."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Link href="/admin/businesses"><StatCard title="Total Businesses" value={stats.totalBusinesses} icon={<Building />} description={stats.newBusinesses} /></Link>
        <Link href="/admin/users"><StatCard title="Total Users" value={stats.totalUsers} icon={<Users />} description="Across all businesses" /></Link>
        <Link href="/admin/analytics"><StatCard title="Total Consents" value={stats.totalConsents} icon={<ListChecks />} description={stats.newConsents} /></Link>
        <Link href="/admin/support"><StatCard title="Open Support Tickets" value={stats.openTickets} icon={<LifeBuoy className="text-destructive"/>} description={stats.highPriorityTickets} /></Link>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <Card>
            <CardHeader>
                <CardTitle>Recent Business Signups</CardTitle>
                <CardDescription>New businesses that have joined the platform recently.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Business Name</TableHead>
                            <TableHead>Plan</TableHead>
                            <TableHead>Date</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {recentSignups.map(signup => (
                            <TableRow key={signup.name}>
                                <TableCell className="font-medium">{signup.name}</TableCell>
                                <TableCell><Badge variant="secondary">{signup.plan}</Badge></TableCell>
                                <TableCell>{new Date(signup.date).toLocaleDateString()}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                 <Button variant="link" asChild className="p-0 h-auto mt-4"><Link href="/admin/businesses">View All Businesses &rarr;</Link></Button>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>System Status</CardTitle>
                <CardDescription>Real-time status of core platform services.</CardDescription>
            </CardHeader>
            <CardContent>
                {systemStatus.map(service => (
                    <div key={service.service} className="flex items-center justify-between p-3 even:bg-muted/50 rounded-md">
                        <p className="font-medium">{service.service}</p>
                        <div className="flex items-center gap-2">
                           <div className={`h-2 w-2 rounded-full ${service.statusColor}`}></div>
                           <p className="text-sm text-muted-foreground">{service.status}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
