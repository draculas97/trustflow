
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { History, Search, FileDown } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { getProcessorLogs } from "@/services/data";
import { useEffect, useState } from "react";

type ProcessorLog = Awaited<ReturnType<typeof getProcessorLogs>>[0];

export default function ProcessorLogsPage() {
    const [processorLogs, setProcessorLogs] = useState<ProcessorLog[]>([]);

    useEffect(() => {
        getProcessorLogs().then(setProcessorLogs);
    }, []);

    return (
        <div>
            <PageHeader
                title="Processing Audit Logs"
                description="Immutable, time-stamped records of all data processing activities."
                backButtonHref="/processor"
            />
            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                            <CardTitle className="flex items-center gap-2"><History /> Event Logs</CardTitle>
                            <CardDescription>Search and filter all processing events.</CardDescription>
                        </div>
                        <div className="flex gap-2 w-full md:w-auto">
                            <div className="relative flex-1 md:flex-initial">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="Search by fiduciary or IP..." className="pl-8" />
                            </div>
                            <Button variant="outline"><FileDown className="mr-2 h-4 w-4"/> Export</Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Timestamp</TableHead>
                                <TableHead>Fiduciary</TableHead>
                                <TableHead>Event</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Source IP</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {processorLogs.map((log) => (
                                <Dialog key={log.id}>
                                    <DialogTrigger asChild>
                                        <TableRow className="cursor-pointer">
                                            <TableCell className="font-mono text-xs">{new Date(log.timestamp).toLocaleString()}</TableCell>
                                            <TableCell>{log.fiduciary}</TableCell>
                                            <TableCell>{log.event}</TableCell>
                                            <TableCell>
                                                <Badge variant={log.status === 'Success' ? 'default' : 'destructive'}>
                                                    {log.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="font-mono text-xs">{log.ip}</TableCell>
                                        </TableRow>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Log Details: {log.id}</DialogTitle>
                                        </DialogHeader>
                                        <div className="grid gap-4 py-4 text-sm">
                                            <div className="grid grid-cols-3 gap-2">
                                                <Label className="text-muted-foreground">Timestamp:</Label>
                                                <span className="col-span-2 font-mono">{new Date(log.timestamp).toLocaleString()}</span>
                                            </div>
                                            <div className="grid grid-cols-3 gap-2">
                                                <Label className="text-muted-foreground">Fiduciary:</Label>
                                                <span className="col-span-2">{log.fiduciary}</span>
                                            </div>
                                            <div className="grid grid-cols-3 gap-2">
                                                <Label className="text-muted-foreground">Event:</Label>
                                                <span className="col-span-2">{log.event}</span>
                                            </div>
                                            <div className="grid grid-cols-3 gap-2">
                                                <Label className="text-muted-foreground">Status:</Label>
                                                <span className="col-span-2">{log.status}</span>
                                            </div>
                                            <div className="grid grid-cols-3 gap-2">
                                                <Label className="text-muted-foreground">Source IP:</Label>
                                                <span className="col-span-2 font-mono">{log.ip}</span>
                                            </div>
                                            <div className="grid grid-cols-3 gap-2">
                                                <Label className="text-muted-foreground">Details:</Label>
                                                <span className="col-span-2">{log.details}</span>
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
    )
}
