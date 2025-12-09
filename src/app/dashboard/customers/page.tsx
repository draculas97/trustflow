
"use client";

import * as React from 'react';
import { PageHeader } from "@/components/dashboard/page-header";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, PlusCircle, CheckCircle, XCircle, Bot, User, Loader2, Edit, Trash2, Eye } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { parseCustomerInfo, type ParseCustomerInfoOutput } from '@/ai/flows/parse-customer-info';
import { getCustomers, getCustomerDetails } from '@/services/data';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Switch } from '@/components/ui/switch';

type Customer = Awaited<ReturnType<typeof getCustomers>>[0];
type CustomerDetails = NonNullable<Awaited<ReturnType<typeof getCustomerDetails>>>;

const ConsentBadge = ({ granted }: { granted: boolean }) => (
    granted ? <CheckCircle className="h-5 w-5 text-green-500" /> : <XCircle className="h-5 w-5 text-destructive" />
);

function AddCustomerDialog() {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = React.useState(false);
    const [unstructuredInfo, setUnstructuredInfo] = React.useState("");
    const [isDialogOpen, setIsDialogOpen] = React.useState(false);

    const handleAddCustomer = (e: React.FormEvent) => {
        e.preventDefault();
        toast({
            title: "Customer Added",
            description: "The new customer has been successfully added to your list.",
        })
        setIsDialogOpen(false);
    }

    const handleParseAndAdd = async () => {
        if (!unstructuredInfo) {
            toast({ variant: 'destructive', title: 'No information provided.'});
            return;
        }
        setIsLoading(true);
        try {
            toast({title: "🤖 Parsing Information...", description: "Our AI is extracting customer details."})
            const parsed: ParseCustomerInfoOutput = await parseCustomerInfo(unstructuredInfo);
            const customerName = [parsed.firstName, parsed.lastName].filter(Boolean).join(" ") || "New Customer";
            toast({title: "✅ Customer Added", description: `${customerName} has been added.`})
        } catch (error) {
            toast({variant: 'destructive', title: 'Parsing Failed', description: 'Could not extract customer details. Please try again or use manual entry.'})
            console.error(error)
        } finally {
            setIsLoading(false);
            setUnstructuredInfo("");
            setIsDialogOpen(false);
        }
    }


    return (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Customer
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Add a New Customer</DialogTitle>
                    <DialogDescription>
                        Add a new customer to your database manually or use AI to parse the information.
                    </DialogDescription>
                </DialogHeader>
                <Tabs defaultValue="manual" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="manual"><User className="mr-2 h-4 w-4"/> Manual Entry</TabsTrigger>
                        <TabsTrigger value="ai"><Bot className="mr-2 h-4 w-4"/> AI Parsing</TabsTrigger>
                    </TabsList>
                    <TabsContent value="manual">
                        <form onSubmit={handleAddCustomer}>
                            <div className="py-4 space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="firstName">First Name</Label>
                                        <Input id="firstName" placeholder="e.g., Jane" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="lastName">Last Name</Label>
                                        <Input id="lastName" placeholder="e.g., Doe" required />
                                    </div>
                                </div>
                                 <div className="space-y-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input id="email" type="email" placeholder="jane.d@example.com" required />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="workPhone">Work Phone</Label>
                                        <Input id="workPhone" placeholder="e.g., (555) 123-4567" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="mobilePhone">Mobile Phone</Label>
                                        <Input id="mobilePhone" placeholder="e.g., (555) 987-6543" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="company">Company Name</Label>
                                        <Input id="company" placeholder="e.g., Acme Inc." />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="website">Website</Label>
                                        <Input id="website" placeholder="e.g., https://acme.com" />
                                    </div>
                                </div>
                                
                                <div className="space-y-4 pt-4 border-t">
                                     <h4 className="font-medium">Billing Address</h4>
                                     <div className="space-y-2">
                                        <Label htmlFor="street">Street Address</Label>
                                        <Input id="street" placeholder="e.g., 123 Main St" />
                                    </div>
                                     <div className="grid grid-cols-3 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="city">City</Label>
                                            <Input id="city" placeholder="e.g., Anytown" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="state">State / Province</Label>
                                            <Input id="state" placeholder="e.g., CA" />
                                        </div>
                                         <div className="space-y-2">
                                            <Label htmlFor="zip">ZIP / Postal Code</Label>
                                            <Input id="zip" placeholder="e.g., 12345" />
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="notes">Notes</Label>
                                    <Textarea id="notes" placeholder="Any additional information..."/>
                                </div>
                            </div>
                            <DialogFooter className="pt-4 border-t">
                                <Button type="submit">Save Customer</Button>
                            </DialogFooter>
                        </form>
                    </TabsContent>
                    <TabsContent value="ai">
                        <div className="py-4 space-y-4">
                            <Label htmlFor="unstructured">Customer Information</Label>
                            <Textarea 
                                id="unstructured" 
                                placeholder="Paste customer details here, e.g., 'Contact: John Smith, CEO, john@techcorp.com, phone 555-1234. He's interested in our enterprise plan.'" 
                                className="h-48"
                                value={unstructuredInfo}
                                onChange={(e) => setUnstructuredInfo(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>
                        <DialogFooter>
                            <Button onClick={handleParseAndAdd} disabled={isLoading}>
                                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Bot className="mr-2 h-4 w-4"/>}
                                Parse & Add Customer
                            </Button>
                        </DialogFooter>
                    </TabsContent>
                </Tabs>
            </DialogContent>
        </Dialog>
    )
}

function ViewProfileDialog({ customerId }: { customerId: string }) {
    const [details, setDetails] = React.useState<CustomerDetails | null>(null);

    React.useEffect(() => {
        if (customerId) {
            getCustomerDetails(customerId).then(setDetails);
        }
    }, [customerId]);

    return (
        <Dialog>
            <DropdownMenuTrigger asChild>
                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                   <Eye className="mr-2 h-4 w-4" /> View Profile
                </DropdownMenuItem>
            </DropdownMenuTrigger>
            <DialogContent className="sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Customer Profile</DialogTitle>
                </DialogHeader>
                {!details ? <div className="flex items-center justify-center h-48"><Loader2 className="h-8 w-8 animate-spin" /></div> : (
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
                        <div className="col-span-1 space-y-4">
                             <div className="flex flex-col items-center text-center">
                                <Avatar className="h-24 w-24 mb-2">
                                    <AvatarImage src={details.avatarUrl} alt={details.name} />
                                    <AvatarFallback>{details.name.split(" ").map(n => n[0]).join('')}</AvatarFallback>
                                </Avatar>
                                <h3 className="font-bold text-lg">{details.name}</h3>
                                <p className="text-sm text-muted-foreground">{details.email}</p>
                            </div>
                             <Card>
                                <CardHeader className="p-4">
                                    <CardTitle className="text-base">Details</CardTitle>
                                </CardHeader>
                                <CardContent className="p-4 pt-0 text-sm space-y-2">
                                     <div className="flex justify-between"><span>Joined:</span> <span>{new Date(details.joined).toLocaleDateString()}</span></div>
                                     <div className="flex justify-between"><span>Last Active:</span> <span>{new Date(details.lastActive).toLocaleDateString()}</span></div>
                                </CardContent>
                            </Card>
                        </div>
                        <div className="col-span-1 md:col-span-2 space-y-4">
                             <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">Consent History</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <Table>
                                        <TableHeader>
                                            <TableRow><TableHead>Type</TableHead><TableHead>Status</TableHead><TableHead>Date</TableHead></TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {details.consentHistory.map(c => <TableRow key={c.id}><TableCell>{c.type}</TableCell><TableCell><ConsentBadge granted={c.granted} /></TableCell><TableCell>{new Date(c.date).toLocaleDateString()}</TableCell></TableRow>)}
                                        </TableBody>
                                    </Table>
                                </CardContent>
                            </Card>
                        </div>
                     </div>
                )}
            </DialogContent>
        </Dialog>
    )
}

function EditConsentsDialog({ customer }: { customer: Customer }) {
    const { toast } = useToast();
    const [marketing, setMarketing] = React.useState(customer.consents.Marketing);
    const [analytics, setAnalytics] = React.useState(customer.consents.Analytics);

    const handleSave = () => {
        // Here you would call an API to save the changes
        toast({ title: "Consents Updated", description: `Consents for ${customer.name} have been saved.`});
    }

    return (
         <Dialog>
            <DropdownMenuTrigger asChild>
                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                    <Edit className="mr-2 h-4 w-4" /> Edit Consents
                </DropdownMenuItem>
            </DropdownMenuTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Consents for {customer.name}</DialogTitle>
                    <DialogDescription>Manually override consent settings for this user.</DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4">
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <Label htmlFor="marketing-switch" className="flex-1">Marketing Consent</Label>
                        <Switch id="marketing-switch" checked={marketing} onCheckedChange={setMarketing} />
                    </div>
                     <div className="flex items-center justify-between rounded-lg border p-4">
                        <Label htmlFor="analytics-switch" className="flex-1">Analytics Consent</Label>
                        <Switch id="analytics-switch" checked={analytics} onCheckedChange={setAnalytics} />
                    </div>
                </div>
                <DialogFooter>
                    <Button onClick={handleSave}>Save Changes</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

function DeleteUserDialog({ customer }: { customer: Customer }) {
    const { toast } = useToast();
    const handleDelete = () => {
        // Here you would call an API to delete the user
        toast({
            variant: "destructive",
            title: "User Deleted",
            description: `${customer.name} has been permanently deleted.`
        });
    }

    return (
        <AlertDialog>
            <DropdownMenuTrigger asChild>
                <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive focus:text-destructive">
                    <Trash2 className="mr-2 h-4 w-4" /> Delete User
                </DropdownMenuItem>
            </DropdownMenuTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete {customer.name}'s account and remove their data from our servers.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}


export default function CustomerManagementPage() {
    const [customers, setCustomers] = React.useState<Customer[]>([]);
    
    React.useEffect(() => {
        getCustomers().then(setCustomers);
    }, []);

    return (
        <div>
            <PageHeader
                title="Customer Management"
                description="View and manage all your users and their consent statuses."
            >
                <AddCustomerDialog />
            </PageHeader>
            <Card>
                <CardHeader>
                    <CardTitle>All Customers</CardTitle>
                    <CardDescription>A list of all users who have interacted with your services.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Marketing</TableHead>
                                <TableHead>Analytics</TableHead>
                                <TableHead>Last Active</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {customers.map((customer) => (
                                <TableRow key={customer.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar>
                                                <AvatarImage src={`https://placehold.co/100x100.png?text=${customer.name.charAt(0)}`} alt={customer.name} data-ai-hint="profile picture" />
                                                <AvatarFallback>{customer.name.split(" ").map(n => n[0]).join('')}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-medium">{customer.name}</p>
                                                <p className="text-sm text-muted-foreground">{customer.email}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell><ConsentBadge granted={customer.consents.Marketing} /></TableCell>
                                    <TableCell><ConsentBadge granted={customer.consents.Analytics} /></TableCell>
                                    <TableCell>{new Date(customer.lastActive).toLocaleDateString()}</TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                    <span className="sr-only">Toggle menu</span>
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <ViewProfileDialog customerId={customer.id} />
                                                <EditConsentsDialog customer={customer} />
                                                <DropdownMenuSeparator />
                                                <DeleteUserDialog customer={customer} />
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
