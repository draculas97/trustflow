
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Lock, FileKey, Network, KeyRound, Fingerprint } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { getSecurityPosture } from "@/services/data";
import { ReactElement, useEffect, useState } from "react";

type SecurityItem = Awaited<ReturnType<typeof getSecurityPosture>>[0];

const iconMap: Record<string, ReactElement> = {
    "Encryption Standards": <FileKey />,
    "Access Control": <Lock />,
    "Authentication": <KeyRound />,
    "Biometric Security": <Fingerprint />,
    "Network Security": <Network />,
    "Compliance Certifications": <ShieldCheck />,
};


export default function SecurityPage() {
    const [securityItems, setSecurityItems] = useState<SecurityItem[]>([]);

    useEffect(() => {
        getSecurityPosture().then(setSecurityItems);
    }, []);

    return (
        <div>
            <PageHeader
                title="Security & Compliance"
                description="Overview of the security posture and compliance certifications for our processing environment."
                backButtonHref="/processor"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {securityItems.map((item, index) => (
                    <Dialog key={index}>
                        <DialogTrigger asChild>
                            <Card className="cursor-pointer hover:border-primary/50 hover:shadow-lg transition-all">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-3">
                                        <div className="p-3 bg-primary/10 rounded-lg text-primary">{iconMap[item.title]}</div>
                                        {item.title}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-xl font-semibold">{item.value}</p>
                                    <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                                </CardContent>
                            </Card>
                        </DialogTrigger>
                         <DialogContent>
                            <DialogHeader>
                                <DialogTitle className="flex items-center gap-3">
                                    {iconMap[item.title]} {item.title}
                                </DialogTitle>
                                <DialogDescription>{item.value}</DialogDescription>
                            </DialogHeader>
                            <div className="prose prose-sm dark:prose-invert max-w-none">
                                <p>{item.details}</p>
                            </div>
                        </DialogContent>
                    </Dialog>
                ))}
            </div>
        </div>
    )
}
