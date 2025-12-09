
"use client";

import * as React from "react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, FileText, Code, ShieldCheck, Copy, Eye } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getAppAnalyses, type AppAnalysis } from "@/services/data";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

const ViewAnalysisDialog = ({ analysis }: { analysis: AppAnalysis }) => {
    const { toast } = useToast();

    const handleCopy = (content: string, type: string) => {
        navigator.clipboard.writeText(content);
        toast({ title: "Copied!", description: `${type} copied to clipboard.`});
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm"><Eye className="mr-2 h-4 w-4"/> View</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Compliance Assets for: {analysis.appName}</DialogTitle>
                    <DialogDescription>
                        Generated on {new Date(analysis.date).toLocaleString()}. Review and copy the assets below.
                    </DialogDescription>
                </DialogHeader>
                <Tabs defaultValue="popup" className="w-full py-4">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="popup"><Code className="mr-2 h-4 w-4"/>Consent Pop-up</TabsTrigger>
                        <TabsTrigger value="policies"><FileText className="mr-2 h-4 w-4"/>Legal Policies</TabsTrigger>
                        <TabsTrigger value="fields"><ShieldCheck className="mr-2 h-4 w-4"/>Identified Fields</TabsTrigger>
                    </TabsList>
                    <TabsContent value="popup" className="mt-4">
                        <Card>
                            <CardHeader>
                                <div className="flex justify-between items-center">
                                    <div>
                                        <CardTitle>Consent Pop-up Code</CardTitle>
                                        <CardDescription>Embed this HTML in your application.</CardDescription>
                                    </div>
                                    <Button size="sm" variant="ghost" onClick={() => handleCopy(analysis.consentPopUpCode, "Pop-up code")}>
                                        <Copy className="mr-2 h-4 w-4"/> Copy Code
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <pre className="text-xs whitespace-pre-wrap bg-muted p-4 rounded-lg max-h-96 overflow-auto">{analysis.consentPopUpCode}</pre>
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="policies" className="mt-4">
                        <Card>
                             <CardHeader>
                                <div className="flex justify-between items-center">
                                    <div>
                                        <CardTitle>Legal Policies</CardTitle>
                                        <CardDescription>Integrate these policies into your legal documents.</CardDescription>
                                    </div>
                                    <Button size="sm" variant="ghost" onClick={() => handleCopy(analysis.legalPolicies, "Policies")}>
                                        <Copy className="mr-2 h-4 w-4"/> Copy Text
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <pre className="text-sm whitespace-pre-wrap bg-muted p-4 rounded-lg max-h-96 overflow-auto">{analysis.legalPolicies}</pre>
                            </CardContent>
                        </Card>
                    </TabsContent>
                     <TabsContent value="fields" className="mt-4">
                        <Card>
                             <CardHeader>
                                <CardTitle>Data Fields Requiring Consent</CardTitle>
                                <CardDescription>This is the list of data fields the AI identified as requiring user consent.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {analysis.dataFieldsRequiringConsent.map(field => (
                                        <Badge key={field} variant="secondary" className="font-mono">{field}</Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </DialogContent>
        </Dialog>
    );
};

export default function ComplianceVaultPage() {
    const [analyses, setAnalyses] = React.useState<AppAnalysis[]>([]);
    
    React.useEffect(() => {
        getAppAnalyses().then(setAnalyses);
    }, []);

    return (
        <div>
            <PageHeader
                title="Compliance Vault"
                description="A secure repository of all your AI-generated compliance assets and analysis reports."
            />
            <Card>
                <CardHeader>
                    <CardTitle>Analysis History</CardTitle>
                    <CardDescription>A log of all app analyses performed.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Application Name</TableHead>
                                <TableHead>Analysis Date</TableHead>
                                <TableHead>Fields Found</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {analyses.length > 0 ? analyses.map((analysis) => (
                                <TableRow key={analysis.id}>
                                    <TableCell className="font-medium">{analysis.appName}</TableCell>
                                    <TableCell>{new Date(analysis.date).toLocaleDateString()}</TableCell>
                                    <TableCell>{analysis.dataFieldsRequiringConsent.length}</TableCell>
                                    <TableCell className="text-right">
                                        <ViewAnalysisDialog analysis={analysis} />
                                    </TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-24 text-center">
                                        No analyses found. Run your first analysis from the AI App Analyzer page.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
