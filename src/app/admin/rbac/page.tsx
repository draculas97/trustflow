
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { getRbacPermissions } from "@/services/data";
import { Building, Save, ShieldCheck, User, Server } from "lucide-react";
import { useEffect, useState } from "react";

type Permission = { id: string; label: string; free: boolean; pro: boolean; enterprise: boolean; }
type Permissions = {
    fiduciary: Permission[],
    principal: Permission[],
    processor: Permission[],
}

const PermissionTable = ({ permissions }: { permissions: Permission[] }) => {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Permission</TableHead>
                    <TableHead className="text-center">Free Plan</TableHead>
                    <TableHead className="text-center">Pro Plan</TableHead>
                    <TableHead className="text-center">Enterprise Plan</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {permissions.map((perm) => (
                    <TableRow key={perm.id}>
                        <TableCell className="font-medium">{perm.label}</TableCell>
                        <TableCell className="text-center"><Checkbox defaultChecked={perm.free} /></TableCell>
                        <TableCell className="text-center"><Checkbox defaultChecked={perm.pro} /></TableCell>
                        <TableCell className="text-center"><Checkbox defaultChecked={perm.enterprise} /></TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}


export default function RbacPage() {
    const { toast } = useToast();
    const [permissions, setPermissions] = useState<Permissions | null>(null);
    
    useEffect(() => {
        getRbacPermissions().then(setPermissions);
    }, []);

    const handleSave = () => {
        toast({
            title: "Permissions Updated",
            description: "Role-based access controls have been successfully saved.",
        })
    }

    if (!permissions) {
        return <div>Loading...</div>
    }

    return (
        <div>
            <PageHeader
                title="Role-Based Access Control (RBAC)"
                description="Manage permissions and features available for each user role and subscription plan."
            >
                <Button onClick={handleSave}>
                    <Save className="mr-2 h-4 w-4" />
                    Save All Changes
                </Button>
            </PageHeader>

            <Tabs defaultValue="fiduciary">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="fiduciary"><Building className="mr-2 h-4 w-4" /> Data Fiduciary</TabsTrigger>
                    <TabsTrigger value="principal"><User className="mr-2 h-4 w-4" /> Data Principal</TabsTrigger>
                    <TabsTrigger value="processor"><Server className="mr-2 h-4 w-4" /> Data Processor</TabsTrigger>
                </TabsList>
                <TabsContent value="fiduciary">
                    <Card>
                        <CardHeader>
                            <CardTitle>Fiduciary Permissions</CardTitle>
                            <CardDescription>Manage access for businesses based on their subscription tier. This also controls organizational hierarchy permissions.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <PermissionTable permissions={permissions.fiduciary} />
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="principal">
                    <Card>
                        <CardHeader>
                            <CardTitle>Principal Permissions</CardTitle>
                            <CardDescription>Manage features available to end-users (Data Principals). These are typically not plan-based.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <PermissionTable permissions={permissions.principal} />
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="processor">
                    <Card>
                        <CardHeader>
                            <CardTitle>Processor Permissions</CardTitle>
                            <CardDescription>Manage features available to Data Processors.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <PermissionTable permissions={permissions.processor} />
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

        </div>
    )
}
