
"use client"

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Wand2, Loader2, Sparkles, User } from "lucide-react";
import { generateAvatar } from "@/ai/flows/generate-avatar";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { AuthContext } from "@/contexts/auth-context";

export default function ProfileSettingsPage() {
    const { toast } = useToast();
    const { user } = React.useContext(AuthContext);
    const [avatarUrl, setAvatarUrl] = React.useState("https://placehold.co/200x200.png");
    const [isGenerating, setIsGenerating] = React.useState(false);
    const [prompt, setPrompt] = React.useState("");
    const passportId = "stacia-biz-a4e8f1b9"; // Example passport ID for a business user

    React.useEffect(() => {
        if (user) {
            setAvatarUrl(user.avatar);
        }
    }, [user]);

    const handleSave = () => {
        toast({
            title: "Settings Saved",
            description: `Your profile settings have been updated successfully.`,
        });
    }

    const handleGenerateAvatar = async () => {
        if (!prompt) {
            toast({ variant: 'destructive', title: 'Prompt is required' });
            return;
        }
        setIsGenerating(true);
        try {
            toast({ title: "🎨 Generating Avatar", description: "AI is creating your masterpiece..." });
            const result = await generateAvatar(prompt);
            setAvatarUrl(result.url);
            toast({ title: "✨ Avatar Generated!", description: "Your new AI-powered avatar is ready." });
        } catch (e) {
            toast({ variant: 'destructive', title: 'Avatar Generation Failed', description: 'Please try a different prompt.' });
            console.error(e);
        } finally {
            setIsGenerating(false);
        }
    }

    if (!user) {
        return (
            <div className="flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        )
    }

  return (
    <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>My Profile</CardTitle>
                <CardDescription>Manage your personal information and company details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                    <div className="relative group">
                        <Avatar className="h-24 w-24 border-2 border-background">
                            <AvatarImage src={avatarUrl} alt="User Avatar" />
                            <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                         <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 rounded-full transition-opacity">
                            <Dialog>
                                <DialogTrigger asChild>
                                     <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                                        <Wand2 className="h-8 w-8" />
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle className="flex items-center gap-2"><Sparkles className="text-primary"/> AI Avatar Generator</DialogTitle>
                                        <DialogDescription>
                                            Describe the avatar you want to create. Be creative!
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-4 py-4">
                                        {isGenerating && (
                                            <div className="relative w-full aspect-square bg-muted rounded-lg flex items-center justify-center">
                                                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                                                <p className="absolute bottom-4 text-sm text-muted-foreground">Generating...</p>
                                            </div>
                                        )}
                                        {!isGenerating && avatarUrl && (
                                            <div className="w-full aspect-square relative">
                                                <Image src={avatarUrl} alt="Generated Avatar" layout="fill" objectFit="cover" className="rounded-lg" />
                                            </div>
                                        )}
                                        <Input 
                                            placeholder="e.g., a photorealistic astronaut in a nebula" 
                                            value={prompt}
                                            onChange={(e) => setPrompt(e.target.value)}
                                            disabled={isGenerating}
                                        />
                                    </div>
                                    <DialogFooter>
                                        <Button variant="outline">Cancel</Button>
                                        <Button onClick={handleGenerateAvatar} disabled={isGenerating}>
                                            {isGenerating ? "Generating..." : "Generate"}
                                        </Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </div>
                    </div>
                    <div className="grid gap-2 flex-1">
                        <h3 className="text-xl font-semibold">{user.name}</h3>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                         <Badge variant="outline" className="font-mono text-xs mt-1 w-fit">{passportId}</Badge>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input id="fullName" defaultValue={user.name} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="companyName">Company Name</Label>
                        <Input id="companyName" defaultValue="App Inc." />
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="password">Change Password</Label>
                    <Input id="password" type="password" placeholder="New Password" />
                </div>
            </CardContent>
        </Card>
        <div className="flex justify-end">
            <Button onClick={handleSave}>Save Changes</Button>
        </div>
    </div>
  );
}
