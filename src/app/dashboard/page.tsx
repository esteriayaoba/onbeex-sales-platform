"use client";

import { useRole } from "@/context/RoleContext";
import SpecialistDashboard from "@/components/dashboards/SpecialistDashboard";
import TeamLeadDashboard from "@/components/dashboards/TeamLeadDashboard";
import ManagerDashboard from "@/components/dashboards/ManagerDashboard";
import AdminDashboard from "@/components/dashboards/AdminDashboard";

export default function DashboardPage() {
  const { currentRole } = useRole();

  if (currentRole === "Sales Specialist") return <SpecialistDashboard />;
  if (currentRole === "Team Lead") return <TeamLeadDashboard />;
  if (currentRole === "Manager") return <ManagerDashboard />;
  if (currentRole === "Admin") return <AdminDashboard />;

  return null;
}
