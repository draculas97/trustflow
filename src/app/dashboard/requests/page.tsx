
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ListTodo, Check, AlertTriangle, Clock } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { getDsrRequests } from "@/services/data";
import { useEffect, useState } from "react";


type DsrRequest = Awaited<ReturnType<typeof getDsrRequests>>[0];

const getStatusBadge = (status: string) => {
    switch (status) {
        case 'Pending':
            return <Badge variant="secondary" className="gap-1"><Clock className="h-3 w-3" /> {status}</Badge>;
        case 'Completed':
            return <Badge className="bg-green-500/20 text-green-700 hover:bg-green-500/30 dark:bg-green-500/10 dark:text-green-400 gap-1"><Check className="h-3 w-3" /> {status}</Badge>;
        case 'Overdue':
            return <Badge variant="destructive" className="gap-1"><AlertTriangle className="h-3 w-3" /> {status}</Badge>;
        default:
            return <Badge>{status}</Badge>;
    }
}


const RequestDetailsDialog = ({ request }: { request: DsrRequest }) => {
    const { toast } = useToast();
    const handleAction = (action: string) => {
        toast({
            title: `Request ${action}`,
            description: `The request ${request.id} has been marked as ${action.toLowerCase()}.`
        })
    }
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm">View</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Request Details: {request.id}</DialogTitle>
                    <DialogDescription>
                        Review and process the data subject request.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="user" className="text-right">User</Label>
                        <Input id="user" value={request.user} readOnly className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="type" className="text-right">Type</Label>
                        <Input id="type" value={request.type} readOnly className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="status" className="text-right">Status</Label>
                        <Input id="status" value={request.status} readOnly className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="received" className="text-right">Received</Label>
                        <Input id="received" value={new Date(request.received).toLocaleDateString()} readOnly className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="due" className="text-right">Due Date</Label>
                        <Input id="due" value={new Date(request.due).toLocaleDateString()} readOnly className="col-span-3" />
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="secondary">Close</Button>
                    </DialogClose>
                    {request.status !== 'Completed' && (
                        <DialogClose asChild>
                            <Button onClick={() => handleAction('Completed')}>Mark as Complete</Button>
                        </DialogClose>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

const DSRTable = ({ requests, statusFilter }: { requests: DsrRequest[], statusFilter: string }) => {
    const filteredRequests = requests.filter(req => {
        if (statusFilter === 'all') return true;
        return req.status.toLowerCase() === statusFilter;
    });

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Request ID</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Received</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {filteredRequests.map((req) => (
                    <TableRow key={req.id}>
                        <TableCell className="font-mono text-xs">{req.id}</TableCell>
                        <TableCell>{req.user}</TableCell>
                        <TableCell><Badge variant="outline">{req.type}</Badge></TableCell>
                        <TableCell>{new Date(req.received).toLocaleDateString()}</TableCell>
                        <TableCell>{new Date(req.due).toLocaleDateString()}</TableCell>
                        <TableCell>{getStatusBadge(req.status)}</TableCell>
                        <TableCell><RequestDetailsDialog request={req} /></TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
};

export default function DsrFulfillmentPage() {
    const [dsrRequests, setDsrRequests] = useState<DsrRequest[]>([]);

    useEffect(() => {
        getDsrRequests().then(setDsrRequests);
    }, []);

    return (
        <div>
            <PageHeader
                title="DSR Fulfillment"
                description="Manage and fulfill Data Subject Requests for access, erasure, and rectification."
            />
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><ListTodo /> Request Queue</CardTitle>
                    <CardDescription>All pending, completed, and overdue Data Subject Requests.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="all">
                        <TabsList>
                            <TabsTrigger value="all">All ({dsrRequests.length})</TabsTrigger>
                            <TabsTrigger value="pending">Pending ({dsrRequests.filter(r => r.status === 'Pending').length})</TabsTrigger>
                            <TabsTrigger value="overdue">Overdue ({dsrRequests.filter(r => r.status === 'Overdue').length})</TabsTrigger>
                            <TabsTrigger value="completed">Completed ({dsrRequests.filter(r => r.status === 'Completed').length})</TabsTrigger>
                        </TabsList>
                        <TabsContent value="all" className="mt-4"><DSRTable requests={dsrRequests} statusFilter="all" /></TabsContent>
                        <TabsContent value="pending" className="mt-4"><DSRTable requests={dsrRequests} statusFilter="pending" /></TabsContent>
                        <TabsContent value="overdue" className="mt-4"><DSRTable requests={dsrRequests} statusFilter="overdue" /></TabsContent>
                        <TabsContent value="completed" className="mt-4"><DSRTable requests={dsrRequests} statusFilter="completed" /></TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}
