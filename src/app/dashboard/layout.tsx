import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import * as React from "react";

export default function BusinessDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardLayout userRole="business">
      {children}
    </DashboardLayout>
  );
}
