
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, GitBranch, BarChart3, Bell, ShieldCheck, Users, ListChecks, FileText, History } from "lucide-react";
import Link from "next/link";

const features = [
  {
    title: "AI App Analyzer",
    description: "Scan your code to find consent gaps and generate required policies automatically.",
    icon: <Bot />,
    href: "/dashboard/ai-analyzer"
  },
  {
    title: "Legal Document Generator",
    description: "Create compliant privacy policies and terms of service with AI assistance.",
    icon: <FileText />,
    href: "/dashboard/legal-docs"
  },
  {
    title: "DPIA Generator",
    description: "Assess data protection risks for new projects with an AI-guided DPIA.",
    icon: <ShieldCheck />,
    href: "/dashboard/dpia"
  },
  {
    title: "Customer Management (CRM)",
    description: "View and manage all your users and their consent statuses in one place.",
    icon: <Users />,
    href: "/dashboard/customers"
  },
  {
    title: "DSR Fulfillment",
    description: "Handle Data Subject Requests for access, erasure, and rectification efficiently.",
    icon: <ListChecks />,
    href: "/dashboard/requests"
  },
  {
    title: "Compliance Analytics",
    description: "Monitor your consent rates, DSR response times, and overall compliance score.",
    icon: <BarChart3 />,
    href: "/dashboard/analytics"
  },
  {
    title: "Consent Audit Trail",
    description: "Access immutable logs of all consent-related activities for auditing purposes.",
    icon: <History />,
    href: "/dashboard/audit-logs"
  }
];

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Compliance Command Center"
        description="Your central hub for managing consent and ensuring regulatory compliance."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <Link href={feature.href} key={index}>
            <Card className="h-full hover:border-primary transition-all hover:shadow-md">
              <CardHeader className="flex-row items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg text-primary">
                  {feature.icon}
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
