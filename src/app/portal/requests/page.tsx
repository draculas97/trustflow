
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ShieldQuestion, Send, PlusCircle, Check, Clock, ShieldAlert } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { getUserDsrRequests } from "@/services/data";
import { useEffect, useState } from "react";

type UserDsrRequest = Awaited<ReturnType<typeof getUserDsrRequests>>[0];

const getStatusBadge = (status: string) => {
    switch (status) {
        case 'Pending':
            return <Badge variant="secondary" className="gap-1"><Clock className="h-3 w-3" /> {status}</Badge>;
        case 'Completed':
            return <Badge className="bg-green-500/20 text-green-700 hover:bg-green-500/30 dark:bg-green-500/10 dark:text-green-400 gap-1"><Check className="h-3 w-3" /> {status}</Badge>;
        case 'Rejected':
            return <Badge variant="destructive" className="gap-1"><ShieldAlert className="h-3 w-3" /> {status}</Badge>;
        default:
            return <Badge>{status}</Badge>;
    }
}


export default function UserRequestsPage() {
    const { toast } = useToast();
    const [existingRequests, setExistingRequests] = useState<UserDsrRequest[]>([]);

    useEffect(() => {
        getUserDsrRequests().then(setExistingRequests);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast({
            title: "Request Submitted",
            description: "Your Data Subject Request has been sent to the service provider.",
        });
        // Here you would close the dialog
    }
    
    return (
        <div>
            <PageHeader
                title="My Data Requests"
                description="Request to access, edit, or delete your data from any connected service."
                backButtonHref="/portal"
            >
                <Dialog>
                    <DialogTrigger asChild>
                         <Button>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            New Data Request
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Create New Data Subject Request (DSR)</DialogTitle>
                            <DialogDescription>
                                Submit a formal request to a service provider regarding your personal data.
                            </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleSubmit}>
                            <div className="grid gap-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="service">Service Provider</Label>
                                    <Select required>
                                        <SelectTrigger id="service">
                                            <SelectValue placeholder="Select a service" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="app-inc">App Inc.</SelectItem>
                                            <SelectItem value="beta-corp">Beta Corp.</SelectItem>
                                            <SelectItem value="gamma-llc">Gamma LLC</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="request-type">Request Type</Label>
                                    <Select required>
                                        <SelectTrigger id="request-type">
                                            <SelectValue placeholder="Select request type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="access">Right to Access (View my data)</SelectItem>
                                            <SelectItem value="rectify">Right to Rectification (Correct my data)</SelectItem>
                                            <SelectItem value="erasure">Right to Erasure (Delete my data)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="submit">
                                    <Send className="mr-2 h-4 w-4"/>
                                    Submit Request
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </PageHeader>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><ShieldQuestion /> Request History</CardTitle>
                    <CardDescription>A log of all your submitted Data Subject Requests.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Request ID</TableHead>
                                <TableHead>Service</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Date Submitted</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {existingRequests.map((req) => (
                                <TableRow key={req.id}>
                                    <TableCell className="font-mono text-xs">{req.id}</TableCell>
                                    <TableCell>{req.service}</TableCell>
                                    <TableCell><Badge variant="outline">{req.type}</Badge></TableCell>
                                    <TableCell>{new Date(req.submitted).toLocaleDateString()}</TableCell>
                                    <TableCell>{getStatusBadge(req.status)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
