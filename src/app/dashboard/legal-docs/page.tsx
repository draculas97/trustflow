
'use client';

import { PageHeader } from '@/components/dashboard/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { generateLegalDocuments, type GenerateLegalDocumentsOutput } from '@/ai/flows/generate-legal-documents';
import { Bot, FileText, Loader2, BookCopy, FileUp } from 'lucide-react';
import * as React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function LegalDocsPage() {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = React.useState(false);
    const [result, setResult] = React.useState<GenerateLegalDocumentsOutput | null>(null);
    const [appDescription, setAppDescription] = React.useState('');
    const [appType, setAppType] = React.useState('');
    const [country, setCountry] = React.useState('');

    const handleGenerate = async () => {
        if (!appDescription || !appType || !country) {
            toast({ variant: 'destructive', title: 'Missing Information', description: 'Please fill out all fields.' });
            return;
        }
        setIsLoading(true);
        setResult(null);
        toast({ title: '✍️ Generating Documents', description: 'Our AI is drafting your legal policies...' });
        try {
            const output = await generateLegalDocuments({ appDescription, appType, country });
            setResult(output);
            toast({ title: '✅ Documents Generated!', description: 'Your policies are ready for review.' });
        } catch (e) {
            toast({ variant: 'destructive', title: 'Generation Failed', description: 'Something went wrong. Please try again.' });
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            <PageHeader
                title="AI Legal Document Generator"
                description="Create compliant privacy policies, terms of service, and cookie policies with AI assistance."
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Application Details</CardTitle>
                            <CardDescription>Provide details about your app for tailored documents.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="app-description">App Description</Label>
                                <Textarea
                                    id="app-description"
                                    placeholder="Describe your app's purpose and functionality..."
                                    className="h-32"
                                    value={appDescription}
                                    onChange={(e) => setAppDescription(e.target.value)}
                                    disabled={isLoading}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="app-type">Application Type</Label>
                                <Select onValueChange={setAppType} disabled={isLoading}>
                                    <SelectTrigger id="app-type">
                                        <SelectValue placeholder="Select app type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="e-commerce">E-commerce</SelectItem>
                                        <SelectItem value="healthcare">Healthcare</SelectItem>
                                        <SelectItem value="banking">Banking</SelectItem>
                                        <SelectItem value="saas">SaaS</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="country">Country</Label>
                                <Select onValueChange={setCountry} disabled={isLoading}>
                                    <SelectTrigger id="country">
                                        <SelectValue placeholder="Select target country" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="India">India</SelectItem>
                                        <SelectItem value="USA">USA</SelectItem>
                                        <SelectItem value="EU">European Union (GDPR)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button onClick={handleGenerate} disabled={isLoading} className="w-full">
                                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileUp className="mr-2 h-4 w-4" />}
                                Generate Documents
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                <div className="lg:col-span-2">
                    <Card className="min-h-[500px]">
                         <CardHeader>
                            <CardTitle>Generated Documents</CardTitle>
                            <CardDescription>Your generated policies will appear here. Review before publishing.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {isLoading && (
                                <div className="flex flex-col items-center justify-center text-center h-96">
                                    <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                                    <p className="font-semibold">Drafting Policies...</p>
                                    <p className="text-sm text-muted-foreground">This may take a moment.</p>
                                </div>
                            )}
                            {!isLoading && !result && (
                                <div className="flex flex-col items-center justify-center text-center h-96 border-2 border-dashed rounded-lg">
                                    <BookCopy className="h-12 w-12 text-muted-foreground mb-4" />
                                    <p className="font-semibold text-muted-foreground">Ready to generate</p>
                                    <p className="text-sm text-muted-foreground">Your policies will be shown here.</p>
                                </div>
                            )}
                            {result && (
                                <Tabs defaultValue="privacy-policy" className="w-full">
                                    <TabsList>
                                        <TabsTrigger value="privacy-policy">Privacy Policy</TabsTrigger>
                                        <TabsTrigger value="terms-of-service">Terms of Service</TabsTrigger>
                                        <TabsTrigger value="cookie-policy">Cookie Policy</TabsTrigger>
                                    </TabsList>
                                    <div className="mt-4 p-4 border rounded-lg max-h-96 overflow-y-auto prose prose-sm dark:prose-invert">
                                        <TabsContent value="privacy-policy">
                                            <pre className="whitespace-pre-wrap font-sans">{result.privacyPolicy}</pre>
                                        </TabsContent>
                                        <TabsContent value="terms-of-service">
                                            <pre className="whitespace-pre-wrap font-sans">{result.termsOfService}</pre>
                                        </TabsContent>
                                        <TabsContent value="cookie-policy">
                                            <pre className="whitespace-pre-wrap font-sans">{result.cookiePolicy}</pre>
                                        </TabsContent>
                                    </div>
                                </Tabs>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
