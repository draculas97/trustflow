
"use client"

import * as React from "react"
import { LayoutGrid, BarChart3, Settings, UserCheck, ListChecks, Building, Lock, History, Bot, Languages, Users, Handshake, ShieldQuestion, MessageSquareWarning, BookOpen, Trophy, ShieldCheck as RbacIcon, LifeBuoy, FileCode, LogOut, FileArchive } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from 'next/navigation'
import { Button } from "../ui/button";
import { ThemeToggle } from "../theme-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { AiGuide } from "./ai-guide";
import { I18nProvider, useI18n } from "@/lib/i18n-provider";
import { motion, AnimatePresence } from "framer-motion";
import { AuthContext } from "@/contexts/auth-context";


const adminNavItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutGrid },
  { href: "/admin/businesses", label: "Businesses", icon: Building },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/rbac", label: "RBAC", icon: RbacIcon },
  { href: "/admin/support", label: "Support", icon: LifeBuoy },
  { href: "/admin/documentation", label: "Documentation", icon: FileCode },
];

const businessNavItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { href: "/dashboard/customers", label: "Customers", icon: Users },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/requests", label: "Requests", icon: ListChecks },
  { href: "/dashboard/vault", label: "Compliance Vault", icon: FileArchive },
  { href: "/dashboard/audit-logs", label: "Audit Logs", icon: History },
];

const principalNavItems = [
    { href: "/portal", label: "Dashboard", icon: LayoutGrid },
    { href: "/portal/preferences", label: "Preferences", icon: ListChecks },
    { href: "/portal/passport", label: "Passport", icon: UserCheck },
    { href: "/portal/requests", label: "My Requests", icon: ShieldQuestion },
    { href: "/portal/grievance", label: "Grievance", icon: MessageSquareWarning },
    { href: "/portal/gamification", label: "Gamification", icon: Trophy },
    { href: "/portal/knowledge-bank", label: "Knowledge Bank", icon: BookOpen },
]

const processorNavItems = [
    { href: "/processor", label: "Dashboard", icon: LayoutGrid },
    { href: "/processor/agreements", label: "Agreements", icon: Handshake },
    { href: "/processor/logs", label: "Audit Logs", icon: History },
    { href: "/processor/security", label: "Security", icon: Lock },
]


type DashboardLayoutProps = {
  children: React.ReactNode;
  userRole: 'admin' | 'business' | 'principal' | 'processor';
};

const navItemMap = {
    admin: adminNavItems,
    business: businessNavItems,
    principal: principalNavItems,
    processor: processorNavItems,
}

function LanguageToggle() {
    const { language, setLanguage } = useI18n();
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Languages className="h-5 w-5" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem onSelect={() => setLanguage('en')} disabled={language === 'en'}>English</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setLanguage('hi')} disabled={language === 'hi'}>हिंदी (Hindi)</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setLanguage('es')} disabled={language === 'es'}>Español (Spanish)</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setLanguage('fr')} disabled={language === 'fr'}>Français (French)</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setLanguage('de')} disabled={language === 'de'}>Deutsch (German)</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setLanguage('ar')} disabled={language === 'ar'}>العربية (Arabic)</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setLanguage('bn')} disabled={language === 'bn'}>বাংলা (Bengali)</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setLanguage('ja')} disabled={language === 'ja'}>日本語 (Japanese)</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setLanguage('pt')} disabled={language === 'pt'}>Português (Portuguese)</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setLanguage('ru')} disabled={language === 'ru'}>Русский (Russian)</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setLanguage('ta')} disabled={language === 'ta'}>தமிழ் (Tamil)</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setLanguage('zh')} disabled={language === 'zh'}>中文 (Chinese)</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}


function NavLink({ href, icon: Icon, label }: { href: string, icon: React.ElementType, label: string }) {
  const pathname = usePathname();
  const isActive = pathname === href || (pathname.startsWith(href) && href.length > 1 && href !== '/dashboard' && href !== '/portal' && href !== '/admin' && href !== '/processor');
  
  const basePaths = ['/dashboard', '/portal', '/admin', '/processor'];
  if (basePaths.includes(href)) {
      if (pathname !== href) {
        return (
            <TooltipProvider delayDuration={0}>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Link
                            href={href}
                            className={cn(
                                "flex items-center justify-center rounded-full h-12 w-12 text-muted-foreground transition-colors hover:text-foreground hover:bg-muted"
                            )}
                        >
                            <Icon className="size-6" />
                        </Link>
                    </TooltipTrigger>
                    <TooltipContent side="right">
                        {label}
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        )
      }
  }


  return (
    <TooltipProvider delayDuration={0}>
        <Tooltip>
            <TooltipTrigger asChild>
                <Link
                    href={href}
                    className={cn(
                        "flex items-center justify-center rounded-full h-12 w-12 text-muted-foreground transition-colors hover:text-foreground hover:bg-muted",
                        isActive && "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground",
                    )}
                >
                    <Icon className="size-6" />
                </Link>
            </TooltipTrigger>
            <TooltipContent side="right">
                {label}
            </TooltipContent>
        </Tooltip>
    </TooltipProvider>
  )
}

function getSettingsHref(role: string) {
    switch (role) {
        case 'admin': return '/admin/settings';
        case 'business': return '/dashboard/settings';
        case 'principal': return '/portal/settings';
        case 'processor': return '/processor/settings';
        default: return '/';
    }
}


function DashboardLayoutContent({ children, userRole }: DashboardLayoutProps) {
  const navItems = navItemMap[userRole];
  const { user, logout } = React.useContext(AuthContext);
  const router = useRouter();

  const settingsHref = getSettingsHref(userRole);
  
  const [isDockVisible, setIsDockVisible] = React.useState(true);
  const lastScrollY = React.useRef(0);

  const handleScroll = React.useCallback(() => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsDockVisible(false); // Scrolling down
    } else {
        setIsDockVisible(true); // Scrolling up
    }
    lastScrollY.current = currentScrollY;
  }, []);

  React.useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
        window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);


  const handleLogout = () => {
    logout();
    router.push('/login');
  };
  
  if (!user || user.role !== userRole) {
    // This can flash for a moment on page load, which is expected.
    // In a real app, you might have a more sophisticated loading screen.
    return (
        <div className="flex h-screen w-full items-center justify-center">
            <p>Loading user session...</p>
        </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full">
      <div className="flex-1 flex flex-col">
          <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-card px-4 lg:px-6">
              <Link href="/" className="flex items-center gap-2 font-bold">
                  <Bot className="size-6 text-primary" />
                  <span className="font-headline text-xl">Stacia TrustFlow</span>
              </Link>
              <div className="w-full flex-1">
                  {/* Optional search bar */}
              </div>
              
              <LanguageToggle />
              <ThemeToggle />
              <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative size-10 rounded-full">
                      <Avatar>
                      <AvatarImage src={user.avatar} data-ai-hint="profile picture" alt="User Avatar" />
                      <AvatarFallback>{user.name.split(" ").map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                  </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.name}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                          {user.email}
                      </p>
                      </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                      <Link href={settingsHref} className="w-full cursor-pointer">
                          <Settings className="mr-2 h-4 w-4" />
                          Settings
                      </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                  </DropdownMenuItem>
                  </DropdownMenuContent>
              </DropdownMenu>
          </header>
          <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
                {children}
          </main>
      </div>
    
      <AnimatePresence>
          {isDockVisible && (
              <motion.nav 
                  className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50"
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 100, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                  <div className="flex items-center gap-2 p-2 bg-card/80 backdrop-blur-sm border rounded-full shadow-lg">
                      {navItems.map(item => (
                          <NavLink key={item.href} {...item} />
                      ))}
                      <div className="h-8 border-l mx-1"></div>
                      <NavLink href={settingsHref} icon={Settings} label="Settings" />
                  </div>
              </motion.nav>
          )}
      </AnimatePresence>

      <AiGuide />
    </div>
  )
}


export function DashboardLayout({ children, userRole }: DashboardLayoutProps) {
    return (
        <I18nProvider>
            <DashboardLayoutContent userRole={userRole} key={userRole}>
                {children}
            </DashboardLayoutContent>
        </I18nProvider>
    )
}
