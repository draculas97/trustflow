import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import * as React from "react";

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardLayout userRole="admin">
      {children}
    </DashboardLayout>
  );
}
