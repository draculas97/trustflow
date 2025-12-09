
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { ListChecks } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { getPreferences } from "@/services/data";
import { useEffect, useState } from "react";

type Service = Awaited<ReturnType<typeof getPreferences>>[0];

export default function PreferencesPage() {
    const { toast } = useToast();
    const [services, setServices] = useState<Service[]>([]);

    useEffect(() => {
        getPreferences().then(setServices);
    }, []);

    const handleSave = (serviceName: string) => {
        toast({
            title: "Preferences Saved",
            description: `Your consent settings for ${serviceName} have been updated.`,
        })
    }

    const handleRevoke = (serviceName: string) => {
        toast({
            variant: "destructive",
            title: "Consents Revoked",
            description: `All consents for ${serviceName} have been revoked.`,
        })
    }

    return (
        <div>
            <PageHeader
                title="My Consent Preferences"
                description="View and manage your data sharing settings for each connected service."
                backButtonHref="/portal"
            />
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><ListChecks /> Service-Specific Consents</CardTitle>
                    <CardDescription>Manage your permissions for each individual application or service you use.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                        {services.map(service => (
                            <AccordionItem value={service.name} key={service.name}>
                                <AccordionTrigger className="text-left hover:no-underline">
                                    <div className="flex-1">
                                        <p className="font-semibold text-lg">{service.name}</p>
                                        <p className="text-sm text-muted-foreground">{service.description}</p>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <div className="space-y-4 p-4 bg-muted/50 rounded-lg">
                                        {service.consents.map(consent => (
                                            <div key={consent.id} className="flex items-center justify-between">
                                                <Label htmlFor={consent.id}>{consent.label}</Label>
                                                <Switch id={consent.id} defaultChecked={consent.enabled} />
                                            </div>
                                        ))}
                                        <div className="pt-4 flex justify-between items-center">
                                             <Button size="sm" variant="destructive" onClick={() => handleRevoke(service.name)}>Revoke All</Button>
                                            <Button size="sm" onClick={() => handleSave(service.name)}>Save for {service.name}</Button>
                                        </div>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </CardContent>
            </Card>
        </div>
    )
}
