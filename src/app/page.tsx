
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, User, Building, Server, ArrowRight, Bot, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import { ThemeToggle } from '@/components/theme-toggle';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground overflow-x-hidden">
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Bot className="h-7 w-7 text-primary" />
            <span className="font-headline text-2xl font-bold tracking-tight">Stacia TrustFlow</span>
          </Link>
          <nav className="flex items-center gap-4">
             <ThemeToggle />
            <Button asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative container py-24 md:py-40 text-center">
             <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(hsl(var(--primary)/0.1)_1px,transparent_1px)] [background-size:32px_32px]"></div>
            <div className="flex flex-col items-center gap-6">
                 <div className="relative w-48 h-48">
                    <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full"></div>
                    <Image
                        src="https://placehold.co/300x300.png"
                        alt="AI Assistant"
                        width={300}
                        height={300}
                        className="rounded-full object-cover"
                        data-ai-hint="robot assistant"
                    />
                 </div>
              <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter">
                The Future of Data Privacy is Here
              </h1>
              <p className="max-w-2xl text-lg text-muted-foreground">
                Stacia TrustFlow is an AI-powered privacy ecosystem designed for clarity and control. 
                Step into a new era of data management.
              </p>
              <div className="flex gap-4">
                <Button size="lg" asChild className="font-bold">
                  <Link href="/signup">Get Started Now</Link>
                </Button>
              </div>
            </div>
        </section>
        
        <section className="container py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                  <h2 className="font-headline text-4xl md:text-5xl font-bold">A Tailored Experience For Everyone</h2>
                  <p className="text-lg text-muted-foreground mt-4">
                      Stacia offers dedicated, intuitive dashboards for every role in the data ecosystem, from individuals managing their consent to businesses ensuring compliance.
                  </p>
                  <ul className="mt-6 space-y-4 text-lg">
                      <li className="flex items-center gap-3"><CheckCircle className="h-6 w-6 text-primary" /> For Data Principals</li>
                      <li className="flex items-center gap-3"><CheckCircle className="h-6 w-6 text-primary" /> For Data Fiduciaries</li>
                      <li className="flex items-center gap-3"><CheckCircle className="h-6 w-6 text-primary" /> For Data Processors</li>
                      <li className="flex items-center gap-3"><CheckCircle className="h-6 w-6 text-primary" /> For Consent Managers</li>
                  </ul>
              </div>
              <div>
                  <Image src="https://placehold.co/600x400.png" alt="Dashboard Preview" width={600} height={400} className="rounded-xl shadow-2xl" data-ai-hint="dashboard analytics" />
              </div>
          </div>
        </section>

        <section className="bg-secondary py-20 md:py-32">
          <div className="container text-center flex flex-col items-center">
            <h2 className="font-headline text-4xl md:text-5xl font-bold">Enter the Future of Privacy</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              Stacia isn't just an app—it’s a privacy companion. Join us and redefine how you interact with data.
            </p>
            <Button size="lg" asChild className="mt-8 font-bold">
              <Link href="/signup">Join Stacia Today</Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/50">
        <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Stacia Labs. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="text-sm hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="text-sm hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
