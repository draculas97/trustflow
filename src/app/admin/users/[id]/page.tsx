
"use client"

import { PageHeader } from "@/components/dashboard/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getUserDetails } from "@/services/data";
import { CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const ConsentBadge = ({ granted }: { granted: boolean }) => (
    granted ? <CheckCircle className="h-5 w-5 text-green-500" /> : <XCircle className="h-5 w-5 text-destructive" />
);

type UserData = Awaited<ReturnType<typeof getUserDetails>>;

export default function UserDetailPage({ params }: { params: { id:string } }) {
    const [userData, setUserData] = useState<UserData | null>(null);

    useEffect(() => {
        getUserDetails(params.id).then(setUserData);
    }, [params.id]);

    if (!userData) {
        return <div>Loading...</div>
    }
    
    return (
        <div>
            <PageHeader
                title="User Details"
                description={`Viewing profile for user ID: ${params.id}`}
                backButtonHref={`/admin/businesses/${userData.business.id}`}
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                    <Card>
                        <CardHeader className="items-center">
                            <Avatar className="h-24 w-24 mb-4">
                                <AvatarImage src={userData.avatarUrl} alt={userData.name} />
                                <AvatarFallback>{userData.name.split(" ").map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <CardTitle>{userData.name}</CardTitle>
                            <CardDescription>{userData.email}</CardDescription>
                            <Badge variant="outline" className="font-mono text-xs mt-2">{userData.passportId}</Badge>
                        </CardHeader>
                        <CardContent className="text-sm space-y-2">
                             <div className="flex justify-between">
                                <span className="text-muted-foreground">Business:</span>
                                <Link href={`/admin/businesses/${userData.business.id}`} className="text-primary hover:underline">{userData.business.name}</Link>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Joined:</span>
                                <span>{new Date(userData.joined).toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Last Active:</span>
                                <span>{new Date(userData.lastActive).toLocaleDateString()}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Consent History</CardTitle>
                            <CardDescription>A log of all consent actions for this user.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Log ID</TableHead>
                                        <TableHead>Consent Type</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Date</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {userData.consents.map(consent => (
                                        <TableRow key={consent.id}>
                                            <TableCell className="font-mono">{consent.id}</TableCell>
                                            <TableCell className="font-medium">{consent.type}</TableCell>
                                            <TableCell><ConsentBadge granted={consent.granted} /></TableCell>
                                            <TableCell>{new Date(consent.date).toLocaleDateString()}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
