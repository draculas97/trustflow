
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { FileWarning, Send } from "lucide-react";

export default function GrievancePage() {
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast({
            title: "Grievance Filed Successfully",
            description: "Your report has been submitted. You will be contacted within 48 hours.",
        });
    }

    return (
        <div>
            <PageHeader
                title="File a Grievance"
                description="Report an issue if you believe your data rights have been violated by a service."
                backButtonHref="/portal"
            />
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><FileWarning /> Grievance Report</CardTitle>
                    <CardDescription>Please provide as much detail as possible. All submissions are confidential.</CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="service">Service Provider / Business</Label>
                             <Select>
                                <SelectTrigger id="service">
                                    <SelectValue placeholder="Select the service you are reporting" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="app-inc">App Inc.</SelectItem>
                                    <SelectItem value="beta-corp">Beta Corp.</SelectItem>
                                    <SelectItem value="gamma-llc">Gamma LLC</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="issue-type">Type of Issue</Label>
                             <Select>
                                <SelectTrigger id="issue-type">
                                    <SelectValue placeholder="Select the nature of your complaint" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="no-response">No response to DSR</SelectItem>
                                    <SelectItem value="data-breach">Suspected Data Breach</SelectItem>
                                    <SelectItem value="improper-use">Improper Use of Data</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="description">Detailed Description</Label>
                            <Textarea id="description" placeholder="Describe the incident, including dates, what happened, and why you believe your rights were violated." className="h-32" required />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="attachment">Attach Evidence (Optional)</Label>
                            <Input id="attachment" type="file" />
                            <p className="text-xs text-muted-foreground">You can upload screenshots, emails, or other relevant documents.</p>
                        </div>
                         <div className="flex justify-end">
                            <Button type="submit">
                                <Send className="mr-2 h-4 w-4"/>
                                Submit Report
                            </Button>
                        </div>
                    </CardContent>
                </form>
            </Card>
        </div>
    )
}
