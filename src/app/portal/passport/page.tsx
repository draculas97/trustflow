
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { QrCode, UserCheck, Download, Share2, ShieldAlert, PauseCircle, PowerOff, History, Calendar, KeyRound, Copy, Fingerprint, Loader2, Wand2, Sparkles, Bot } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import React, { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Progress } from "@/components/ui/progress";
import { getPassportData } from "@/services/data";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { negotiateConsent } from "@/ai/flows/negotiate-consent";
import type { NegotiateConsentOutput, NegotiateConsentInput } from "@/ai/flows/negotiate-consent-types";

type PassportSetting = { id: string; label: string; description: string; enabled: boolean };
type PassportData = {
    user: { name: string; avatarUrl: string; fallback: string; };
    passportSettings: PassportSetting[];
    usageHistory: { id: string; service: string; action: string; date: string; }[];
};

const SecurityCheckDialog = ({ onVerified }: { onVerified: () => void }) => {
    const [isVerifying, setIsVerifying] = useState(false);

    const handleVerify = () => {
        setIsVerifying(true);
        setTimeout(() => {
            setIsVerifying(false);
            onVerified();
        }, 1500);
    };

    return (
        <DialogContent>
            <DialogHeader>
                <DialogTitle className="flex items-center gap-2"><Fingerprint /> Identity Verification Required</DialogTitle>
                <DialogDescription>For your security, please confirm your identity before deactivating your passport.</DialogDescription>
            </DialogHeader>
            <div className="py-8 flex flex-col items-center justify-center gap-4">
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    {isVerifying ? <Loader2 className="h-12 w-12 animate-spin" /> : <Fingerprint className="h-12 w-12" />}
                </div>
                <p className="text-muted-foreground text-center">
                    {isVerifying ? "Verifying..." : "This simulates a biometric check using WebAuthn (e.g., fingerprint, face ID)."}
                </p>
            </div>
            <DialogFooter>
                <Button variant="outline">Cancel</Button>
                <Button onClick={handleVerify} disabled={isVerifying}>
                    {isVerifying ? "Please wait..." : "Verify Identity"}
                </Button>
            </DialogFooter>
        </DialogContent>
    )
}

const AiNegotiatorDialog = ({ open, setOpen, suggestions, onApply }: { open: boolean, setOpen: (open: boolean) => void, suggestions: NegotiateConsentOutput | null, onApply: (settings: PassportSetting[]) => void }) => {
    if (!suggestions) return null;
    
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2"><Sparkles className="text-primary"/> AI Suggestions</DialogTitle>
                    <DialogDescription>
                        Here are the settings our AI recommends based on your goal.
                    </DialogDescription>
                </DialogHeader>
                 <div className="py-4 space-y-4">
                    <p className="text-sm p-3 bg-muted rounded-lg">{suggestions.explanation}</p>
                    <div className="space-y-2">
                        {suggestions.suggestedSettings.map(setting => (
                            <div key={setting.id} className="flex items-center justify-between">
                                <Label htmlFor={`suggestion-${setting.id}`}>{setting.label}</Label>
                                <Switch id={`suggestion-${setting.id}`} checked={setting.enabled} disabled />
                            </div>
                        ))}
                    </div>
                 </div>
                <DialogFooter>
                    <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={() => { onApply(suggestions.suggestedSettings); setOpen(false); }}>Apply Suggestions</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}


export default function PassportPage() {
    const { toast } = useToast();
    const [data, setData] = useState<PassportData | null>(null);
    const [passportId, setPassportId] = useState('');
    const [expiryDate, setExpiryDate] = useState('');
    const [token, setToken] = useState('');
    const [countdown, setCountdown] = useState(30);
    const [animationKey, setAnimationKey] = useState(0);
    const [isSecurityCheckOpen, setIsSecurityCheckOpen] = useState(false);
    const [isFinalConfirmOpen, setIsFinalConfirmOpen] = useState(false);
    
    const [negotiationGoal, setNegotiationGoal] = useState<string>("");
    const [isNegotiating, setIsNegotiating] = useState(false);
    const [negotiationResult, setNegotiationResult] = useState<NegotiateConsentOutput | null>(null);
    const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);


    const generateToken = () => {
        const newToken = Math.floor(100000 + Math.random() * 900000).toString();
        setToken(newToken);
        setAnimationKey(prev => prev + 1); // Reset the CSS animation
    }

    useEffect(() => {
        getPassportData().then(setData);

        // IDs and Dates
        setPassportId(`stacia-ppt-${Math.random().toString(36).substr(2, 9)}`);
        const today = new Date();
        const futureDate = new Date(today.setFullYear(today.getFullYear() + 1));
        setExpiryDate(futureDate.toLocaleDateString('en-CA'));

        // TOTP Simulation
        generateToken();
        const interval = setInterval(() => {
            setCountdown(prev => {
                if (prev <= 1) {
                    generateToken();
                    return 30;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const handleSave = () => {
        toast({
            title: "Passport Updated",
            description: "Your universal consent preferences have been saved.",
        })
    }

    const handleCopy = () => {
        navigator.clipboard.writeText(token);
        toast({
            title: "Copied!",
            description: "Token copied to clipboard."
        })
    }

    const handleNegotiate = async () => {
        if (!negotiationGoal || !data) {
            toast({ variant: 'destructive', title: "Please select a goal." });
            return;
        }
        setIsNegotiating(true);
        try {
            toast({ title: "🤖 AI Negotiator is working...", description: "Analyzing your preferences to find the best settings."})
            const result = await negotiateConsent({
                currentSettings: data.passportSettings,
                negotiationGoal: negotiationGoal as any,
            });
            setNegotiationResult(result);
            setIsSuggestionsOpen(true);
        } catch (error) {
            console.error("Negotiation failed", error);
            toast({ variant: 'destructive', title: "Negotiation Failed", description: "The AI negotiator encountered an error. Please try again." });
        } finally {
            setIsNegotiating(false);
        }
    }

    const applySuggestions = (suggestedSettings: PassportSetting[]) => {
        if (!data) return;
        setData({ ...data, passportSettings: suggestedSettings });
        toast({ title: "✨ Suggestions Applied", description: "Your passport preferences have been updated." });
    }

    const handleSettingChange = (settingId: string, checked: boolean) => {
        if (!data) return;
        const updatedSettings = data.passportSettings.map(s => s.id === settingId ? { ...s, enabled: checked } : s);
        setData({ ...data, passportSettings: updatedSettings });
    }
    
    if (!data) {
        return <div className="flex items-center justify-center h-full"><Loader2 className="h-8 w-8 animate-spin"/></div>
    }

    const { passportSettings, usageHistory, user } = data;
    
    return (
        <div>
            <PageHeader
                title="Universal Consent Passport"
                description="Your portable, secure, and universal consent profile. Manage once, apply everywhere."
                 backButtonHref="/portal"
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><UserCheck /> Global Preferences</CardTitle>
                            <CardDescription>These settings act as your default for any new service you join.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {passportSettings.map(setting => (
                                <div key={setting.id} className="flex items-center justify-between p-4 border rounded-lg">
                                    <div>
                                        <Label htmlFor={setting.id} className="font-semibold">{setting.label}</Label>
                                        <p className="text-sm text-muted-foreground">{setting.description}</p>
                                    </div>
                                    <Switch id={setting.id} checked={setting.enabled} onCheckedChange={(checked) => handleSettingChange(setting.id, checked)} />
                                </div>
                            ))}
                        </CardContent>
                         <CardFooter className="flex justify-end">
                            <Button onClick={handleSave}>Save Preferences</Button>
                        </CardFooter>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Bot className="text-primary"/> AI Consent Negotiator</CardTitle>
                            <CardDescription>Let our AI help you find the right balance between privacy and features.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col sm:flex-row gap-4">
                            <Select onValueChange={setNegotiationGoal} value={negotiationGoal}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a negotiation goal..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="maximize-privacy">Maximize Privacy</SelectItem>
                                    <SelectItem value="balanced">Balanced Approach</SelectItem>
                                    <SelectItem value="maximize-features">Maximize Features</SelectItem>
                                </SelectContent>
                            </Select>
                            <Button onClick={handleNegotiate} disabled={isNegotiating || !negotiationGoal} className="w-full sm:w-auto">
                                {isNegotiating ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Wand2 className="mr-2 h-4 w-4"/>}
                                Negotiate with AI
                            </Button>
                        </CardContent>
                    </Card>

                    <AiNegotiatorDialog open={isSuggestionsOpen} setOpen={setIsSuggestionsOpen} suggestions={negotiationResult} onApply={applySuggestions} />

                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><History /> Usage History</CardTitle>
                            <CardDescription>A log of all services that have accessed your passport.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <Table>
                               <TableHeader>
                                   <TableRow>
                                       <TableHead>Log ID</TableHead>
                                       <TableHead>Service</TableHead>
                                       <TableHead>Action</TableHead>
                                       <TableHead>Date</TableHead>
                                   </TableRow>
                               </TableHeader>
                               <TableBody>
                                   {usageHistory.map((item) => (
                                        <TableRow key={item.id}>
                                             <TableCell className="font-mono text-xs">{item.id}</TableCell>
                                             <TableCell className="font-medium">{item.service}</TableCell>
                                             <TableCell>{item.action}</TableCell>
                                             <TableCell className="font-mono text-xs">{new Date(item.date).toLocaleString()}</TableCell>
                                        </TableRow>
                                   ))}
                               </TableBody>
                           </Table>
                        </CardContent>
                    </Card>

                     <Card className="border-destructive/50">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-destructive"><ShieldAlert /> Danger Zone</CardTitle>
                            <CardDescription>These actions are irreversible. Please proceed with caution.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col sm:flex-row gap-4">
                            <Button variant="outline" className="w-full justify-center"><PauseCircle className="mr-2 h-4 w-4" /> Pause All Services</Button>
                             
                            <Dialog open={isSecurityCheckOpen} onOpenChange={setIsSecurityCheckOpen}>
                                <DialogTrigger asChild>
                                     <Button variant="destructive" className="w-full justify-center"><PowerOff className="mr-2 h-4 w-4" /> Deactivate Passport</Button>
                                </DialogTrigger>
                                <SecurityCheckDialog onVerified={() => {
                                    setIsSecurityCheckOpen(false);
                                    setIsFinalConfirmOpen(true);
                                }}/>
                            </Dialog>
                             <AlertDialog open={isFinalConfirmOpen} onOpenChange={setIsFinalConfirmOpen}>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            This action cannot be undone. This will permanently deactivate your passport and revoke all consents across all connected services. You will have to create a new passport from scratch.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => toast({variant: "destructive", title: "Passport Deactivated"})}>
                                            Continue
                                        </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </CardContent>
                    </Card>
                </div>

                <div className="lg:col-span-1 space-y-6">
                   <Card className="shadow-2xl bg-gradient-to-br from-primary/10 via-background to-background">
                       <CardContent className="pt-6">
                            <div className="flex items-start gap-4">
                               <Avatar className="h-16 w-16 border-2 border-primary/50">
                                   <AvatarImage src={user.avatarUrl} data-ai-hint="profile picture" />
                                   <AvatarFallback>{user.fallback}</AvatarFallback>
                               </Avatar>
                               <div className="flex-1">
                                   <p className="text-muted-foreground text-sm">Data Principal</p>
                                   <p className="text-xl font-bold">{user.name}</p>
                                   <p className="font-mono text-xs text-muted-foreground mt-1 break-all">{passportId}</p>
                               </div>
                           </div>
                           <div className="my-6 p-4 bg-white rounded-lg flex items-center justify-center">
                                <QrCode className="h-40 w-40 text-black" />
                           </div>
                            <div className="flex justify-between items-center text-sm mb-4">
                                <span className="text-muted-foreground flex items-center gap-1.5"><Calendar className="h-4 w-4" /> Expires On</span>
                                <span className="font-semibold">{expiryDate}</span>
                            </div>
                           <div className="space-y-2">
                               <Button className="w-full"><Share2 className="mr-2 h-4 w-4" /> Share Passport</Button>
                               <Button variant="secondary" className="w-full"><Download className="mr-2 h-4 w-4" /> Download JSON</Button>
                           </div>
                       </CardContent>
                   </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><KeyRound/> Security Token</CardTitle>
                            <CardDescription>Use this code for secure actions. Refreshes every 30 seconds.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-2">
                                <div className="flex-1 text-2xl font-mono font-bold tracking-widest p-3 bg-muted rounded-lg text-center">
                                    {token.slice(0, 3)} - {token.slice(3, 6)}
                                </div>
                                <Button variant="outline" size="icon" onClick={handleCopy}>
                                    <Copy className="h-4 w-4"/>
                                </Button>
                            </div>
                            <div className="flex items-center gap-2 mt-3">
                                <Progress key={animationKey} className="h-2 [&>div]:animate-[progress-bar-countdown_30s_linear]" />
                                <span className="text-sm font-mono text-muted-foreground w-8 text-right">{countdown}s</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
