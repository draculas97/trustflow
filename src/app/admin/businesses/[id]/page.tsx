
"use client"

import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Calendar, DollarSign, MoreVertical, Shield } from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getBusinessDetails } from "@/services/data";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type BusinessData = Awaited<ReturnType<typeof getBusinessDetails>>;

export default function BusinessDetailPage() {
    const params = useParams();
    const id = params.id as string;
    const [businessData, setBusinessData] = useState<BusinessData | null>(null);

    useEffect(() => {
        if (id) {
            getBusinessDetails(id).then(setBusinessData);
        }
    }, [id]);

    if (!businessData) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <PageHeader
                title={businessData.name}
                description={`Details and management for business ID: ${id}`}
                backButtonHref="/admin/businesses"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Status</CardTitle>
                        <Shield className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <Badge variant={businessData.status === 'Active' ? 'default' : 'destructive'}>{businessData.status}</Badge>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Subscription Plan</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{businessData.plan}</div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Date Joined</CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{new Date(businessData.joined).toLocaleDateString()}</div>
                    </CardContent>
                </Card>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Users</CardTitle>
                            <CardDescription>All users associated with {businessData.name}.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>User Name</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>Joined</TableHead>
                                        <TableHead><span className="sr-only">Actions</span></TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {businessData.users.map(user => (
                                        <TableRow key={user.id}>
                                            <TableCell className="font-medium">{user.name}</TableCell>
                                            <TableCell>{user.email}</TableCell>
                                            <TableCell>{new Date(user.joined).toLocaleDateString()}</TableCell>
                                            <TableCell>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent>
                                                        <DropdownMenuItem asChild><Link href={`/admin/users/${user.id}`}>View Details</Link></DropdownMenuItem>
                                                        <DropdownMenuItem>Suspend User</DropdownMenuItem>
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
                <div>
                     <Card>
                        <CardHeader>
                            <CardTitle>Business Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Admin:</span>
                                <span>{businessData.admin.name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Admin Email:</span>
                                <span>{businessData.admin.email}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Website:</span>
                                <a href={businessData.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{businessData.website}</a>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
