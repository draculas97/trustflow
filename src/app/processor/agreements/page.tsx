
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Handshake, FileText } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { getDpaAgreements } from "@/services/data";
import { useEffect, useState } from "react";

type Agreement = Awaited<ReturnType<typeof getDpaAgreements>>[0];

export default function AgreementsPage() {
    const [agreements, setAgreements] = useState<Agreement[]>([]);

    useEffect(() => {
        getDpaAgreements().then(setAgreements);
    }, []);

    return (
        <div>
            <PageHeader
                title="Data Processing Agreements (DPAs)"
                description="Manage all legal agreements and processing instructions with data fiduciaries."
                backButtonHref="/processor"
            />
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Handshake /> Active Agreements</CardTitle>
                    <CardDescription>A list of all data fiduciaries you have a DPA with.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Fiduciary</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Effective Date</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {agreements.map((agreement) => (
                                <TableRow key={agreement.id}>
                                    <TableCell className="font-medium">{agreement.fiduciary}</TableCell>
                                    <TableCell>
                                        <Badge variant={agreement.status === 'Active' ? 'default' : 'secondary'}>
                                            {agreement.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{agreement.effectiveDate}</TableCell>
                                    <TableCell>
                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <Button variant="outline" size="sm" disabled={agreement.status !== 'Active'}>
                                                     <FileText className="mr-2 h-4 w-4" /> View DPA
                                                </Button>
                                            </DialogTrigger>
                                            <DialogContent>
                                                <DialogHeader>
                                                    <DialogTitle>DPA with {agreement.fiduciary}</DialogTitle>
                                                    <DialogDescription>Effective Date: {agreement.effectiveDate}</DialogDescription>
                                                </DialogHeader>
                                                <div className="prose prose-sm dark:prose-invert max-w-none">
                                                    <h4>Agreement Details</h4>
                                                    <p>{agreement.details}</p>
                                                    <h4>Processing Instructions</h4>
                                                    <ul>
                                                        <li>Data must be encrypted at rest and in transit.</li>
                                                        <li>Data must not be stored outside the specified region.</li>
                                                        <li>All access must be logged and audited.</li>
                                                    </ul>
                                                    <p>This is a summary. For the full legal document, please refer to the signed PDF.</p>
                                                </div>
                                            </DialogContent>
                                        </Dialog>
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
