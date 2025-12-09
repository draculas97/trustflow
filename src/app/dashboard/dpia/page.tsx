
'use client';

import * as React from 'react';
import { PageHeader } from '@/components/dashboard/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { conductDpia, type ConductDpiaOutput } from '@/ai/flows/conduct-dpia';
import { Bot, Loader2, FileText, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function DpiaPage() {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = React.useState(false);
    const [result, setResult] = React.useState<ConductDpiaOutput | null>(null);
    const [formState, setFormState] = React.useState({
        projectName: '',
        projectDescription: '',
        dataCategories: '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormState(prev => ({ ...prev, [id]: value }));
    };

    const handleGenerate = async () => {
        if (!formState.projectName || !formState.projectDescription || !formState.dataCategories) {
            toast({ variant: 'destructive', title: 'Missing Information', description: 'Please fill out all fields.' });
            return;
        }
        setIsLoading(true);
        setResult(null);
        toast({ title: '🤖 Starting Assessment', description: 'Our AI is analyzing your project...' });
        try {
            const output = await conductDpia({
                projectName: formState.projectName,
                projectDescription: formState.projectDescription,
                dataCategories: formState.dataCategories,
            });
            setResult(output);
            toast({ title: '✅ Assessment Complete!', description: 'Your DPIA report is ready for review.' });
        } catch (e) {
            toast({ variant: 'destructive', title: 'Assessment Failed', description: 'Something went wrong. Please try again.' });
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            <PageHeader
                title="Data Protection Impact Assessment (DPIA)"
                description="Use our AI assistant to assess the data protection risks of a new project or feature."
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Project Details</CardTitle>
                            <CardDescription>Provide details about your project for the AI to assess.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="projectName">Project/Feature Name</Label>
                                <Input
                                    id="projectName"
                                    placeholder="e.g., New User Recommendation Engine"
                                    value={formState.projectName}
                                    onChange={handleInputChange}
                                    disabled={isLoading}
                                />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="projectDescription">Project Description</Label>
                                <Textarea
                                    id="projectDescription"
                                    placeholder="Describe the project's goals, how it works, and what it does."
                                    className="h-32"
                                    value={formState.projectDescription}
                                    onChange={handleInputChange}
                                    disabled={isLoading}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="dataCategories">Categories of Personal Data Collected</Label>
                                <Textarea
                                    id="dataCategories"
                                    placeholder="List the types of personal data involved, e.g., Name, Email, IP Address, Browsing History, Location Data..."
                                    className="h-24"
                                    value={formState.dataCategories}
                                    onChange={handleInputChange}
                                    disabled={isLoading}
                                />
                            </div>
                            <Button onClick={handleGenerate} disabled={isLoading} className="w-full">
                                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
                                Generate DPIA Report
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                <div className="lg:col-span-2">
                    <Card className="min-h-[500px]">
                         <CardHeader>
                            <CardTitle>DPIA Report</CardTitle>
                            <CardDescription>Your generated report will appear here. Review before finalizing.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {isLoading && (
                                <div className="flex flex-col items-center justify-center text-center h-96">
                                    <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                                    <p className="font-semibold">Assessing Risks...</p>
                                    <p className="text-sm text-muted-foreground">This may take a moment.</p>
                                </div>
                            )}
                            {!isLoading && !result && (
                                <div className="flex flex-col items-center justify-center text-center h-96 border-2 border-dashed rounded-lg">
                                    <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                                    <p className="font-semibold text-muted-foreground">Ready to start</p>
                                    <p className="text-sm text-muted-foreground">Your report will be shown here.</p>
                                </div>
                            )}
                            {result && (
                                <div className="space-y-6 prose prose-sm dark:prose-invert max-w-none">
                                    <div>
                                        <h3 className="flex items-center gap-2"><AlertTriangle className="text-destructive"/> Identified Risks</h3>
                                        <ul className="list-disc pl-5">
                                            {result.identifiedRisks.map((risk, index) => (
                                                <li key={index}>{risk}</li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h3 className="flex items-center gap-2"><ShieldCheck className="text-green-500"/> Mitigation Suggestions</h3>
                                        <ul className="list-disc pl-5">
                                            {result.mitigationSuggestions.map((suggestion, index) => (
                                                <li key={index}>{suggestion}</li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h3 className="flex items-center gap-2">Overall Assessment</h3>
                                        <p>{result.overallAssessment}</p>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
