
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, CheckCircle, Clock, Send, Archive } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";
import { getSupportTickets, type Ticket } from "@/services/data";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

const getPriorityBadge = (priority: string) => {
    switch(priority) {
        case 'High': return 'destructive';
        case 'Medium': return 'secondary';
        default: return 'outline';
    }
}

const TicketDetailsDialog = ({ ticket: initialTicket, onUpdate }: { ticket: Ticket, onUpdate: (updatedTicket: Ticket) => void }) => {
    const { toast } = useToast();
    const [ticket, setTicket] = useState(initialTicket);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleSendResponse = () => {
        toast({
            title: "Response Sent",
            description: `Your response for ticket ${ticket.id} has been sent.`,
        });
        setIsDialogOpen(false);
    }
    
    const handleResolveTicket = () => {
        const updatedTicket = {...ticket, status: "Resolved" };
        setTicket(updatedTicket);
        onUpdate(updatedTicket);
        toast({
            title: "Ticket Resolved",
            description: `Ticket ${ticket.id} has been marked as resolved.`,
        });
        setIsDialogOpen(false);
    }
    
    // Keep internal state in sync if the prop changes from the parent list
    useEffect(() => {
        setTicket(initialTicket);
    }, [initialTicket]);

    return (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
                <TableRow key={ticket.id} className="cursor-pointer">
                    <TableCell className="font-mono text-xs">{ticket.id}</TableCell>
                    <TableCell className="font-medium">{ticket.subject}</TableCell>
                    <TableCell><Badge variant={getPriorityBadge(ticket.priority)}>{ticket.priority}</Badge></TableCell>
                    <TableCell>
                        <Badge variant={ticket.status === 'Open' ? 'default' : 'secondary'} className="gap-1">
                            {ticket.status === 'Open' ? <Clock className="h-3 w-3" /> : <CheckCircle className="h-3 w-3" />}
                            {ticket.status}
                        </Badge>
                    </TableCell>
                    <TableCell>{new Date(ticket.lastUpdate).toLocaleDateString()}</TableCell>
                    <TableCell>
                         <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DialogTrigger asChild>
                                    <DropdownMenuItem onSelect={(e) => e.preventDefault()}>View Ticket</DropdownMenuItem>
                                </DialogTrigger>
                                <DropdownMenuItem>Assign to Agent</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={handleResolveTicket}>
                                    <Archive className="mr-2 h-4 w-4"/>
                                    Mark as Resolved
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                </TableRow>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>{ticket.subject}</DialogTitle>
                    <DialogDescription>
                        Ticket ID: {ticket.id} | From: {ticket.from}
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-6">
                    <div>
                        <h4 className="font-semibold mb-2">Issue Details</h4>
                        <p className="text-sm text-muted-foreground p-4 bg-muted rounded-lg">{ticket.details}</p>
                    </div>
                     <div>
                        <h4 className="font-semibold mb-2">Response</h4>
                        <Textarea placeholder="Write your response to the client..." className="h-32"/>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                         <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button onClick={handleSendResponse}><Send className="mr-2 h-4 w-4" /> Send Response</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default function SupportPage() {
    const [tickets, setTickets] = useState<Ticket[]>([]);

    useEffect(() => {
        getSupportTickets().then(setTickets);
    }, []);

    const handleUpdateTicket = (updatedTicket: Ticket) => {
        setTickets(currentTickets => currentTickets.map(t => t.id === updatedTicket.id ? updatedTicket : t));
    };

    return (
        <div>
            <PageHeader
                title="Support Tickets"
                description="Manage and resolve support requests from all businesses."
            />
            <Card>
                <CardHeader>
                    <CardTitle>Ticket Queue</CardTitle>
                    <CardDescription>All active and resolved support tickets.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Ticket ID</TableHead>
                                <TableHead>Subject</TableHead>
                                <TableHead>Priority</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Last Update</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {tickets.map(ticket => (
                                <TicketDetailsDialog key={ticket.id} ticket={ticket} onUpdate={handleUpdateTicket} />
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
