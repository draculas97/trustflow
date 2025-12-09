
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link";
import { getBusinesses } from "@/services/data";
import { useEffect, useState } from "react";

type Business = Awaited<ReturnType<typeof getBusinesses>>[0];

export default function BusinessManagementPage() {
    const [businesses, setBusinesses] = useState<Business[]>([]);

    useEffect(() => {
        getBusinesses().then(setBusinesses);
    }, []);

    return (
        <div>
            <PageHeader
                title="Business Management"
                description="Onboard, view, and manage all businesses on the platform."
            >
                <Button asChild>
                    <Link href="/admin/businesses/onboard">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Onboard Business
                    </Link>
                </Button>
            </PageHeader>
            <Card>
                <CardHeader>
                    <CardTitle>All Businesses</CardTitle>
                    <CardDescription>A complete list of all fiduciary clients.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Business Name</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Plan</TableHead>
                                <TableHead>Joined Date</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {businesses.map((biz) => (
                                <TableRow key={biz.id}>
                                    <TableCell className="font-medium">
                                        <Link href={`/admin/businesses/${biz.id}`} className="hover:underline">
                                            {biz.name}
                                        </Link>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={biz.status === 'Active' ? 'default' : biz.status === 'Churned' ? 'destructive' : 'secondary'}>
                                            {biz.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{biz.plan}</TableCell>
                                    <TableCell>{new Date(biz.joined).toLocaleDateString()}</TableCell>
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
                                                <DropdownMenuItem asChild><Link href={`/admin/businesses/${biz.id}`}>View Details</Link></DropdownMenuItem>
                                                <DropdownMenuItem>Manage Subscription</DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem className="text-destructive">Deactivate</DropdownMenuItem>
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
