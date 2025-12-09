
"use client"

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Bot } from 'lucide-react';
import React, { type FormEvent, useContext } from 'react';
import { useToast } from '@/hooks/use-toast';
import { AuthContext } from '@/contexts/auth-context';

export default function SignupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { signup } = useContext(AuthContext);

  const handleSignup = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, this would create a user in the DB.
    // For now, we'll just show a toast and redirect to onboarding.
    signup();
    toast({
      title: "Account Created!",
      description: "Let's get your profile set up.",
    });
    router.push('/onboarding');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <Bot className="h-10 w-10 text-primary" />
              <span className="font-headline text-4xl font-bold">Stacia</span>
            </Link>
            <p className="text-muted-foreground text-lg">
                Create your account to get started
            </p>
        </div>
        
        <Card>
          <form onSubmit={handleSignup}>
            <CardHeader>
                <CardTitle>Create an Account</CardTitle>
                <CardDescription>Enter your details to create your Stacia account.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" type="text" placeholder="John Doe" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="m@example.com" required />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" required />
                </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
                <Button className="w-full" type="submit">
                    Create Account
                </Button>
                <div className="text-center text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <Link href="/login" className="underline">
                        Login
                    </Link>
                </div>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
