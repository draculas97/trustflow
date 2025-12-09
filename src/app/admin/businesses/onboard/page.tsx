
"use client";

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Check, Building, User, DollarSign, Mic, Loader2, Wand2, Square, Circle } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { transcribeAndParseOnboarding } from '@/ai/flows/transcribe-and-parse-onboarding';
import type { TranscribeAndParseOnboardingOutput } from '@/ai/flows/transcribe-and-parse-onboarding';
import { cn } from '@/lib/utils';
import { addBusiness } from '@/services/data';

interface FormData {
    businessName: string;
    businessWebsite: string;
    industry: string;
    adminFirstName: string;
    adminLastName: string;
    adminEmail: string;
    plan: string;
}

export default function OnboardBusinessPage() {
    const { toast } = useToast();
    const router = useRouter();
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [formData, setFormData] = useState<Partial<FormData>>({});
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);

    const processAudio = async (audioDataUri: string) => {
        setIsProcessing(true);
        toast({
            title: "🎤 Processing Audio...",
            description: "AI is transcribing and parsing the details. Please wait.",
        });

        try {
            const result: TranscribeAndParseOnboardingOutput = await transcribeAndParseOnboarding({ audioDataUri });
            
            setFormData(prev => ({
                ...prev,
                businessName: result.companyName || '',
                adminFirstName: result.firstName || '',
                adminLastName: result.lastName || '',
                adminEmail: result.email || '',
                businessWebsite: result.website || '',
            }));

            toast({
                title: "✅ Parsing Complete",
                description: "The form has been pre-filled with the extracted information.",
            });
        } catch (error) {
            console.error("Audio parsing failed:", error);
            toast({
                variant: "destructive",
                title: "Parsing Failed",
                description: "Could not extract information from the audio. Please fill the form manually.",
            });
        } finally {
            setIsProcessing(false);
        }
    }


    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = async () => {
            const audioDataUri = reader.result as string;
            await processAudio(audioDataUri);
        };
        reader.onerror = (error) => {
             console.error("File reading error:", error);
             toast({ variant: "destructive", title: "File Error", description: "Could not read the audio file."});
             setIsProcessing(false);
        }
    };

    const handleToggleRecording = async () => {
        if (isRecording) {
            mediaRecorderRef.current?.stop();
            setIsRecording(false);
        } else {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                mediaRecorderRef.current = new MediaRecorder(stream);
                audioChunksRef.current = [];
                
                mediaRecorderRef.current.ondataavailable = (event) => {
                    audioChunksRef.current.push(event.data);
                };

                mediaRecorderRef.current.onstop = () => {
                    const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                    const reader = new FileReader();
                    reader.readAsDataURL(audioBlob);
                    reader.onloadend = () => {
                        const base64data = reader.result as string;
                        processAudio(base64data);
                    }
                    stream.getTracks().forEach(track => track.stop()); // Stop microphone access
                };

                mediaRecorderRef.current.start();
                setIsRecording(true);
                toast({ title: "🔴 Recording Started", description: "Click the button again to stop." });
            } catch (err) {
                console.error("Error accessing microphone:", err);
                toast({ variant: 'destructive', title: "Microphone Error", description: "Could not access the microphone. Please check permissions." });
            }
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    }
    
    const handleSelectChange = (id: keyof FormData, value: string) => {
        setFormData(prev => ({ ...prev, [id]: value }));
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await addBusiness({
                name: formData.businessName!,
                plan: formData.plan!,
            });
            toast({
                title: "Onboarding Complete!",
                description: `${formData.businessName} has been successfully added to the platform.`,
            });
            router.push('/admin/businesses');
        } catch (error) {
             toast({
                variant: "destructive",
                title: "Onboarding Failed",
                description: "There was an error saving the new business. Please try again.",
            });
            setIsSubmitting(false);
        }
    }

    const isBusy = isProcessing || isRecording || isSubmitting;

    return (
        <div>
            <PageHeader
                title="Onboard New Business"
                description="Securely add a new Data Fiduciary to the Stacia TrustFlow platform."
                backButtonHref="/admin/businesses"
            />
            <form onSubmit={handleSubmit}>
                <div className="space-y-8">

                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Wand2 /> AI-Powered Onboarding</CardTitle>
                            <CardDescription>Upload an audio file or record voice notes to have our AI pre-fill the form for you.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Button asChild variant="outline" className="w-full" disabled={isBusy}>
                               <Label htmlFor="audio-upload" className="w-full cursor-pointer flex items-center justify-center">
                                    {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Mic className="mr-2 h-4 w-4" />}
                                    {isProcessing ? 'Processing...' : 'Upload Audio File'}
                               </Label>
                            </Button>
                             <input id="audio-upload" type="file" accept="audio/*" className="hidden" onChange={handleFileChange} disabled={isBusy} />

                            <Button variant={isRecording ? "destructive" : "outline"} className="w-full" onClick={handleToggleRecording} disabled={isProcessing}>
                                {isRecording ? <Square className="mr-2 h-4 w-4 fill-current"/> : <Circle className={cn("mr-2 h-4 w-4", isRecording && "fill-destructive")}/>}
                                {isRecording ? 'Stop Recording' : 'Start Recording'}
                            </Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Building /> Business Information</CardTitle>
                            <CardDescription>Enter the legal and contact details of the business.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="businessName">Business Name</Label>
                                <Input id="businessName" placeholder="e.g., App Inc." required value={formData.businessName || ''} onChange={handleInputChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="businessWebsite">Website</Label>
                                <Input id="businessWebsite" placeholder="https://example.com" required value={formData.businessWebsite || ''} onChange={handleInputChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="industry">Industry</Label>
                                <Select required value={formData.industry || ''} onValueChange={(value) => handleSelectChange('industry', value)}>
                                    <SelectTrigger id="industry">
                                        <SelectValue placeholder="Select industry" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="e-commerce">E-commerce</SelectItem>
                                        <SelectItem value="saas">SaaS</SelectItem>
                                        <SelectItem value="healthcare">Healthcare</SelectItem>
                                        <SelectItem value="finance">Finance</SelectItem>
                                        <SelectItem value="other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><User /> Primary Admin Contact</CardTitle>
                            <CardDescription>This user will be the main administrator for the business account.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="adminFirstName">First Name</Label>
                                <Input id="adminFirstName" placeholder="John" required value={formData.adminFirstName || ''} onChange={handleInputChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="adminLastName">Last Name</Label>
                                <Input id="adminLastName" placeholder="Doe" required value={formData.adminLastName || ''} onChange={handleInputChange} />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Label htmlFor="adminEmail">Email Address</Label>
                                <Input id="adminEmail" type="email" placeholder="admin@example.com" required value={formData.adminEmail || ''} onChange={handleInputChange} />
                            </div>
                        </CardContent>
                    </Card>

                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><DollarSign /> Subscription & Legal</CardTitle>
                            <CardDescription>Set the subscription plan and confirm legal agreements.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                             <div className="space-y-2">
                                <Label htmlFor="plan">Subscription Plan</Label>
                                <Select required value={formData.plan || ''} onValueChange={(value) => handleSelectChange('plan', value)}>
                                    <SelectTrigger id="plan">
                                        <SelectValue placeholder="Select plan" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="free">Free</SelectItem>
                                        <SelectItem value="pro">Pro</SelectItem>
                                        <SelectItem value="enterprise">Enterprise</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex items-center space-x-2 md:col-span-2 pt-6">
                                <Checkbox id="dpa" required />
                                <Label htmlFor="dpa" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                   Data Processing Agreement (DPA) has been signed and is in effect.
                                </Label>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end">
                        <Button size="lg" type="submit" disabled={isBusy}>
                            {isSubmitting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Check className="mr-2 h-5 w-5" />}
                            {isSubmitting ? 'Submitting...' : 'Complete Onboarding'}
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
}
