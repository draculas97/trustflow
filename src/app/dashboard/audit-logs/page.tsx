
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FileSearch, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label";
import { getAuditLogs } from "@/services/data";
import { useEffect, useState } from "react";

type AuditLog = Awaited<ReturnType<typeof getAuditLogs>>[0];

const getBadgeVariant = (action: string) => {
    if (action.includes('Given')) return 'default';
    if (action.includes('Revoked')) return 'destructive';
    if (action.includes('Updated')) return 'secondary';
    return 'outline';
};

export default function AuditLogsPage() {
    const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);

    useEffect(() => {
        getAuditLogs().then(setAuditLogs);
    }, []);

    return (
        <div>
            <PageHeader
                title="Consent Audit Trail"
                description="Access immutable logs of all consent-related activities for auditing and compliance verification."
            />
            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                         <div>
                            <CardTitle className="flex items-center gap-2"><FileSearch /> Activity Logs</CardTitle>
                            <CardDescription>A chronological record of all actions taken within your account.</CardDescription>
                        </div>
                        <div className="flex items-center gap-2 w-full md:w-auto">
                           <Select>
                             <SelectTrigger className="w-full md:w-[180px]">
                               <SelectValue placeholder="Filter by category..." />
                             </SelectTrigger>
                             <SelectContent>
                               <SelectItem value="all">All Categories</SelectItem>
                               <SelectItem value="consent">Consent</SelectItem>
                               <SelectItem value="policy">Policy</SelectItem>
                               <SelectItem value="dsr">DSR</SelectItem>
                               <SelectItem value="system">System</SelectItem>
                             </SelectContent>
                           </Select>
                            <Button variant="outline"><FileDown className="mr-2 h-4 w-4" /> Export CSV</Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Timestamp</TableHead>
                                <TableHead>Actor ID</TableHead>
                                <TableHead>Action</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Details</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {auditLogs.map((log) => (
                                <Dialog key={log.id}>
                                    <DialogTrigger asChild>
                                        <TableRow className="cursor-pointer">
                                            <TableCell className="font-mono text-xs">{new Date(log.timestamp).toLocaleString()}</TableCell>
                                            <TableCell className="font-mono text-xs">{log.actor}</TableCell>
                                            <TableCell><Badge variant={getBadgeVariant(log.action)}>{log.action}</Badge></TableCell>
                                            <TableCell>{log.type}</TableCell>
                                            <TableCell>{log.details}</TableCell>
                                        </TableRow>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Log Details</DialogTitle>
                                            <DialogDescription>Detailed information for log ID: {log.id}</DialogDescription>
                                        </DialogHeader>
                                        <div className="grid gap-4 py-4 text-sm">
                                            <div className="grid grid-cols-3 gap-2">
                                                <Label className="text-muted-foreground">Timestamp:</Label>
                                                <span className="col-span-2 font-mono">{new Date(log.timestamp).toLocaleString()}</span>
                                            </div>
                                            <div className="grid grid-cols-3 gap-2">
                                                <Label className="text-muted-foreground">Actor ID:</Label>
                                                <span className="col-span-2 font-mono">{log.actor}</span>
                                            </div>
                                             <div className="grid grid-cols-3 gap-2">
                                                <Label className="text-muted-foreground">Action:</Label>
                                                <span className="col-span-2">{log.action}</span>
                                            </div>
                                            <div className="grid grid-cols-3 gap-2">
                                                <Label className="text-muted-foreground">Category:</Label>
                                                <span className="col-span-2">{log.type}</span>
                                            </div>
                                            <div className="grid grid-cols-3 gap-2">
                                                <Label className="text-muted-foreground">Details:</Label>
                                                <span className="col-span-2">{log.details}</span>
                                            </div>
                                             <div className="grid grid-cols-3 gap-2">
                                                <Label className="text-muted-foreground">Source IP:</Label>
                                                <span className="col-span-2 font-mono">{log.ip}</span>
                                            </div>
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
