
'use client';

import { PageHeader } from '@/components/dashboard/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { analyzeAppCode, type AnalyzeAppCodeOutput } from '@/ai/flows/analyze-app-code';
import { Bot, Loader2, FileText, ListChecks, Save, Check, Copy, Eye, Code } from 'lucide-react';
import * as React from 'react';
import { addAppAnalysis } from '@/services/data';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

export default function AiAnalyzerPage() {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = React.useState(false);
    const [isSaving, setIsSaving] = React.useState(false);
    const [result, setResult] = React.useState<AnalyzeAppCodeOutput | null>(null);
    const [appName, setAppName] = React.useState('');
    const [codebase, setCodebase] = React.useState('');
    const [businessType, setBusinessType] = React.useState('');

    const handleAnalysis = async () => {
        if (!codebase || !businessType || !appName) {
            toast({ variant: 'destructive', title: 'Missing Information', description: 'Please provide app name, codebase and business type.' });
            return;
        }
        setIsLoading(true);
        setResult(null);
        toast({ title: '🤖 Starting Analysis', description: 'Our AI is scanning your app...' });
        try {
            const output = await analyzeAppCode({ codebase, businessType });
            setResult(output);
            toast({ title: '✅ Analysis Complete!', description: 'Consent gaps and recommendations found.' });
        } catch (e) {
            toast({ variant: 'destructive', title: 'Analysis Failed', description: 'Something went wrong. Please try again.' });
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSave = async () => {
        if (!result || !appName) return;
        setIsSaving(true);
        try {
            await addAppAnalysis({
                appName,
                ...result
            });
            toast({
                title: '✅ Analysis Saved',
                description: `The analysis for ${appName} has been saved to your Compliance Vault.`
            });
        } catch (error) {
            console.error(error);
            toast({ variant: 'destructive', title: 'Save Failed', description: 'Could not save the analysis.' });
        } finally {
            setIsSaving(false);
        }
    };

    const handleCopyCode = () => {
        if (!result) return;
        navigator.clipboard.writeText(result.consentPopUpCode);
        toast({ title: 'Copied!', description: 'Pop-up code copied to clipboard.' });
    }

    return (
        <div>
            <PageHeader
                title="AI App Analyzer"
                description="Scan your codebase to automatically identify data fields requiring consent and generate necessary policies."
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Analysis Input</CardTitle>
                            <CardDescription>Provide your app's code and business type.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="space-y-2">
                                <Label htmlFor="appName">App Name</Label>
                                <Input
                                    id="appName"
                                    placeholder="e.g., My E-Commerce App"
                                    value={appName}
                                    onChange={(e) => setAppName(e.target.value)}
                                    disabled={isLoading}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="codebase">Paste Your Codebase</Label>
                                <Textarea
                                    id="codebase"
                                    placeholder="Paste your raw code or a link to your Git repo here..."
                                    className="h-48"
                                    value={codebase}
                                    onChange={(e) => setCodebase(e.target.value)}
                                    disabled={isLoading}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="business-type">Business Type</Label>
                                <Select onValueChange={setBusinessType} value={businessType} disabled={isLoading}>
                                    <SelectTrigger id="business-type">
                                        <SelectValue placeholder="Select business type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="e-commerce">E-commerce</SelectItem>
                                        <SelectItem value="healthcare">Healthcare</SelectItem>
                                        <SelectItem value="banking">Banking</SelectItem>
                                        <SelectItem value="saas">SaaS</SelectItem>
                                        <SelectItem value="social-media">Social Media</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button onClick={handleAnalysis} disabled={isLoading || isSaving} className="w-full">
                                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
                                Analyze Now
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                <div className="lg:col-span-2">
                    <Card className="min-h-[500px]">
                        <CardHeader className='flex-row items-start justify-between'>
                            <div>
                                <CardTitle>Analysis Results</CardTitle>
                                <CardDescription>The AI's findings will appear here.</CardDescription>
                            </div>
                            {result && (
                                <Button onClick={handleSave} disabled={isSaving || isLoading} variant="outline" size="sm">
                                    {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Save className="mr-2 h-4 w-4" />}
                                    Save to Vault
                                </Button>
                            )}
                        </CardHeader>
                        <CardContent>
                            {isLoading && (
                                <div className="flex flex-col items-center justify-center text-center h-96">
                                    <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                                    <p className="font-semibold">Analyzing Codebase...</p>
                                    <p className="text-sm text-muted-foreground">This may take a moment.</p>
                                </div>
                            )}
                            {!isLoading && !result && (
                                <div className="flex flex-col items-center justify-center text-center h-96 border-2 border-dashed rounded-lg">
                                    <Bot className="h-12 w-12 text-muted-foreground mb-4" />
                                    <p className="font-semibold text-muted-foreground">Ready to start</p>
                                    <p className="text-sm text-muted-foreground">Your results will be shown here.</p>
                                </div>
                            )}
                            {result && (
                               <Tabs defaultValue="preview" className="w-full">
                                    <TabsList className="grid w-full grid-cols-4">
                                        <TabsTrigger value="preview"><Eye className="mr-2 h-4 w-4"/>Preview</TabsTrigger>
                                        <TabsTrigger value="code"><Code className="mr-2 h-4 w-4"/>Pop-up Code</TabsTrigger>
                                        <TabsTrigger value="fields"><ListChecks className="mr-2 h-4 w-4"/>Data Fields</TabsTrigger>
                                        <TabsTrigger value="policies"><FileText className="mr-2 h-4 w-4"/>Legal Policies</TabsTrigger>
                                    </TabsList>
                                    <TabsContent value="preview" className="mt-4">
                                        <Card>
                                            <CardHeader>
                                                <CardTitle>Live Preview</CardTitle>
                                                <CardDescription>This is a sandboxed preview of the generated consent pop-up.</CardDescription>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="relative w-full h-80 bg-muted rounded-lg overflow-hidden border">
                                                     <iframe
                                                        srcDoc={result.consentPopUpCode}
                                                        className="w-full h-full"
                                                        title="Consent Pop-up Preview"
                                                        sandbox="allow-scripts"
                                                    />
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </TabsContent>
                                    <TabsContent value="code" className="mt-4">
                                         <Card>
                                            <CardHeader className="flex-row justify-between items-center">
                                                <div>
                                                    <CardTitle>Consent Pop-up Code</CardTitle>
                                                    <CardDescription>Embed this HTML in your application.</CardDescription>
                                                </div>
                                                 <Button variant="ghost" size="sm" onClick={handleCopyCode}><Copy className="mr-2 h-4 w-4" /> Copy Code</Button>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="bg-muted p-4 rounded-lg max-h-96 overflow-auto">
                                                    <pre className="text-xs whitespace-pre-wrap">{result.consentPopUpCode}</pre>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </TabsContent>
                                    <TabsContent value="fields" className="mt-4">
                                         <Card>
                                            <CardHeader>
                                                <CardTitle>Data Fields Requiring Consent</CardTitle>
                                                <CardDescription>The AI identified these data fields in your code as requiring user consent.</CardDescription>
                                            </CardHeader>
                                            <CardContent>
                                                {result.dataFieldsRequiringConsent.length > 0 ? (
                                                    <div className="flex flex-wrap gap-2">
                                                        {result.dataFieldsRequiringConsent.map((field) => (
                                                            <Badge key={field} variant="secondary" className="font-mono">{field}</Badge>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <p className="text-sm text-muted-foreground">No specific fields requiring consent were automatically identified. Please review manually.</p>
                                                )}
                                            </CardContent>
                                        </Card>
                                    </TabsContent>
                                    <TabsContent value="policies" className="mt-4">
                                        <Card>
                                            <CardHeader>
                                                <CardTitle>Recommended Legal Policies</CardTitle>
                                                <CardDescription>These are the legal texts the AI recommends based on your app type.</CardDescription>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="p-4 bg-muted rounded-lg text-sm whitespace-pre-wrap max-h-96 overflow-auto">{result.legalPolicies}</div>
                                            </CardContent>
                                        </Card>
                                    </TabsContent>
                               </Tabs>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
