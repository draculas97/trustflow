import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import * as React from "react";

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardLayout userRole="principal">
      {children}
    </DashboardLayout>
  );
}
