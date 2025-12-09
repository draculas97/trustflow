
"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Building, User, Server, ShieldCheck, ArrowRight, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

const roles = [
  {
    name: 'Data Principal',
    description: 'I want to manage my personal data and consents.',
    icon: <User className="h-8 w-8" />,
    value: 'principal',
    path: '/portal'
  },
  {
    name: 'Data Fiduciary',
    description: 'I represent a business that collects user data.',
    icon: <Building className="h-8 w-8" />,
    value: 'business',
    path: '/dashboard'
  },
  {
    name: 'Data Processor',
    description: 'I process data on behalf of other businesses.',
    icon: <Server className="h-8 w-8" />,
    value: 'processor',
    path: '/processor'
  },
  {
    name: 'Consent Manager',
    description: 'I am an administrator for the platform.',
    icon: <ShieldCheck className="h-8 w-8" />,
    value: 'admin',
    path: '/admin'
  },
];

export default function OnboardingPage() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  const handleContinue = () => {
    if (!selectedRole) {
      toast({
        variant: 'destructive',
        title: 'Please select a role',
        description: 'You must choose a role to continue.',
      });
      return;
    }

    // In a real app, you'd save this role to the user's profile in the DB.
    const roleDetails = roles.find(r => r.value === selectedRole);
    toast({
      title: 'Profile Complete!',
      description: `You've been set up as a ${roleDetails?.name}. Redirecting...`,
    });
    router.push(roleDetails?.path || '/dashboard');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-3xl">
        <div className="text-center mb-12">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <Bot className="h-10 w-10 text-primary" />
              <span className="font-headline text-4xl font-bold">Stacia</span>
            </Link>
            <h1 className="text-3xl font-bold tracking-tight">Welcome to Stacia TrustFlow!</h1>
            <p className="text-muted-foreground text-lg mt-2">To get started, please tell us which role best describes you.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roles.map((role) => (
            <Card
              key={role.value}
              onClick={() => setSelectedRole(role.value)}
              className={cn(
                "cursor-pointer transition-all hover:shadow-lg",
                selectedRole === role.value ? "border-primary ring-2 ring-primary" : "hover:border-primary/50"
              )}
            >
              <CardHeader className="items-center text-center">
                <div className={cn("p-4 rounded-lg mb-4 text-primary", selectedRole === role.value ? 'bg-primary text-primary-foreground' : 'bg-primary/10')}>
                  {role.icon}
                </div>
                <CardTitle className="font-headline text-2xl">{role.name}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">{role.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 flex justify-end">
          <Button size="lg" onClick={handleContinue} disabled={!selectedRole}>
            Continue <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
