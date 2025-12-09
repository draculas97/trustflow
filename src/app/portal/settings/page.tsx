
"use client"

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getPrincipalSettingsProfile } from "@/services/data";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import { AuthContext } from "@/contexts/auth-context";

type ProfileData = Awaited<ReturnType<typeof getPrincipalSettingsProfile>>;

export default function PrincipalProfileSettingsPage() {
  const { toast } = useToast();
  const [profile, setProfile] = React.useState<ProfileData | null>(null);
  const { user } = React.useContext(AuthContext);
  
  React.useEffect(() => {
    getPrincipalSettingsProfile().then(setProfile);
  }, []);

  const handleSave = () => {
    toast({
      title: "Settings Saved",
      description: "Your profile has been updated.",
    });
  }

  if (!profile || !user) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Data Principal Profile</CardTitle>
          <CardDescription>
            This is your personal account information.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                    <AvatarImage src={user.avatar} alt="User Avatar" data-ai-hint="profile picture" />
                    <AvatarFallback>{user.name.split(" ").map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="grid gap-1.5">
                    <h3 className="text-xl font-semibold">{user.name}</h3>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                    <Badge variant="outline" className="font-mono text-xs mt-1 w-fit">{profile.passportId}</Badge>
                </div>
            </div>
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" defaultValue={user.name} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue={user.email} />
          </div>
        </CardContent>
      </Card>
      <div className="flex justify-end">
        <Button onClick={handleSave}>Save Changes</Button>
      </div>
    </div>
  )
}
