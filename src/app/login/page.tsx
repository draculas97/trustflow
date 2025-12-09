
"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Bot } from 'lucide-react';
import { useState, type FormEvent, useContext, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { ThemeToggle } from '@/components/theme-toggle';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AuthContext } from '@/contexts/auth-context';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [role, setRole] = useState('business');
  const { login, user } = useContext(AuthContext);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    login(role as 'admin' | 'business' | 'principal' | 'processor');
  };
  
  useEffect(() => {
    if (user) {
        toast({
            title: 'Login Successful',
            description: `Welcome back! Redirecting to your dashboard.`,
        });

        switch (user.role) {
            case 'admin':
                router.push('/admin');
                break;
            case 'business':
                router.push('/dashboard');
                break;
            case 'principal':
                router.push('/portal');
                break;
            case 'processor':
                router.push('/processor');
                break;
            default:
                router.push('/dashboard');
        }
    }
  }, [user, router, toast]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary/50 p-4 relative">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <Bot className="h-8 w-8 text-primary" />
              <span className="font-headline text-3xl font-bold">Stacia</span>
            </Link>
            <h1 className="text-2xl font-semibold">Welcome Back</h1>
            <p className="text-muted-foreground text-sm">
                Sign in to access your dashboard
            </p>
        </div>
        
        <Card>
          <form onSubmit={handleLogin}>
            <CardContent className="pt-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="role">I am a...</Label>
                  <Select value={role} onValueChange={setRole}>
                    <SelectTrigger id="role">
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="business">Data Fiduciary (Business)</SelectItem>
                      <SelectItem value="principal">Data Principal (User)</SelectItem>
                      <SelectItem value="processor">Data Processor</SelectItem>
                      <SelectItem value="admin">Platform Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="m@example.com" 
                      required 
                    />
                </div>
                 <div className="space-y-2">
                    <div className="flex items-center">
                        <Label htmlFor="password">Password</Label>
                        <Link href="#" className="ml-auto inline-block text-sm text-primary hover:underline">
                            Forgot password?
                        </Link>
                    </div>
                    <Input id="password" type="password" required defaultValue="password" />
                </div>
                <Button className="w-full" type="submit">
                    Sign In
                </Button>
            </CardContent>
            <CardFooter className="flex-col items-center justify-center text-sm pb-6">
                <div className="text-muted-foreground">
                    Don't have an account?{" "}
                    <Link href="/signup" className="underline text-primary">
                        Sign up for free
                    </Link>
                </div>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
