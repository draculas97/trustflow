import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import * as React from "react";

export default function ProcessorDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardLayout userRole="processor">
      {children}
    </DashboardLayout>
  );
}
