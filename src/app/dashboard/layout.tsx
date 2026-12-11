import type { ReactNode } from "react";

import DashboardLayoutClient from "@/components/dashboard/layout/DashboardLayoutClient";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <DashboardLayoutClient>{children}</DashboardLayoutClient>;
}
