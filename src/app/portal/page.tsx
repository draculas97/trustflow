
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ListChecks, UserCheck, ShieldQuestion, MessageSquareWarning } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getPortalDashboardData } from "@/services/data";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n-provider";

type PortalDashboardData = Awaited<ReturnType<typeof getPortalDashboardData>>;

export default function PortalDashboardPage() {
  const [data, setData] = useState<PortalDashboardData | null>(null);
  const { t } = useI18n();

  const quickActions = [
    { title: t('portalDashboard.consentsCard.title'), description: t('portalDashboard.consentsCard.description'), icon: <ListChecks />, href: "/portal/preferences"},
    { title: t('portalDashboard.passportCard.title'), description: t('portalDashboard.passportCard.description'), icon: <UserCheck />, href: "/portal/passport"},
    { title: t('portalDashboard.requestsCard.title'), description: t('portalDashboard.requestsCard.description'), icon: <ShieldQuestion />, href: "/portal/requests"},
    { title: t('portalDashboard.grievanceCard.title'), description: t('portalDashboard.grievanceCard.description'), icon: <MessageSquareWarning />, href: "/portal/grievance"},
  ];

  useEffect(() => {
      getPortalDashboardData().then(setData);
  }, []);
  
  if (!data) {
      return <div>Loading...</div>
  }
  
  const { recentActivity } = data;

  return (
    <div>
      <PageHeader
        title={t('portalDashboard.title')}
        description={t('portalDashboard.description')}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {quickActions.map((action) => (
             <Link href={action.href} key={action.title}>
                 <Card className="h-full hover:border-primary transition-colors hover:shadow-md">
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-lg text-primary">
                                {action.icon}
                            </div>
                            <CardTitle className="text-lg">{action.title}</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">{action.description}</p>
                    </CardContent>
                 </Card>
            </Link>
        ))}
      </div>
       <Card>
        <CardHeader>
            <CardTitle>Recent Consent Activity</CardTitle>
            <CardDescription>A log of your most recent consent changes and data requests.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Service</TableHead>
                        <TableHead>Action</TableHead>
                        <TableHead>Date</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {recentActivity.map((activity, index) => (
                        <TableRow key={index}>
                            <TableCell className="font-medium">{activity.service}</TableCell>
                            <TableCell>
                                <Badge variant={activity.action.includes('granted') ? 'default' : activity.action.includes('revoked') ? 'destructive' : 'secondary'}>
                                    {activity.action}
                                </Badge>
                            </TableCell>
                            <TableCell>{new Date(activity.date).toLocaleDateString()}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
             <Button variant="link" asChild className="p-0 h-auto mt-4"><Link href="/portal/preferences">View All Preferences &rarr;</Link></Button>
        </CardContent>
      </Card>
    </div>
  );
}
