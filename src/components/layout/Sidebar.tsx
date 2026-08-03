"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRole, Role } from "@/context/RoleContext";
import { useState } from "react";
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  CreditCard,
  Network,
  Settings,
  TrendingUp,
  Trophy,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import styles from "./Sidebar.module.css";

const NAV_ITEMS = {
  "Sales Specialist": [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Referrals", href: "/dashboard/referrals", icon: TrendingUp },
    { label: "Businesses", href: "/dashboard/businesses", icon: Briefcase },
    { label: "Commissions", href: "/dashboard/commissions", icon: CreditCard },
    { label: "Progression", href: "/dashboard/progression", icon: Trophy },
  ],
  "Team Lead": [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "My Team", href: "/dashboard/organization", icon: Users },
    { label: "Team Businesses", href: "/dashboard/businesses", icon: Briefcase },
    { label: "Team Commissions", href: "/dashboard/commissions", icon: CreditCard },
    { label: "Progression", href: "/dashboard/progression", icon: Trophy },
  ],
  Manager: [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "Organization", href: "/dashboard/organization", icon: Network },
    { label: "All Businesses", href: "/dashboard/businesses", icon: Briefcase },
    { label: "Financials", href: "/dashboard/commissions", icon: CreditCard },
  ],
  Admin: [
    { label: "Command Center", href: "/dashboard", icon: LayoutDashboard },
    { label: "Global Org", href: "/dashboard/organization", icon: Network },
    { label: "System Config", href: "/dashboard/settings", icon: Settings },
  ]
};

export default function Sidebar() {
  const pathname = usePathname();
  const { currentRole, authorizedWorkspaces, setRole } = useRole();
  const [workspaceOpen, setWorkspaceOpen] = useState(false);

  const visibleNav = NAV_ITEMS[currentRole as keyof typeof NAV_ITEMS] || [];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoContainer}>
        <img src="/logo.png" alt="OnBeeX Logo" width={32} height={32} style={{ borderRadius: 8, objectFit: 'contain' }} />
        <span style={{ fontWeight: 700, fontSize: '1.25rem' }}>OnBeeX</span>
      </div>

      <div className={styles.workspaceSelector}>
        <button 
           className={styles.workspaceBtn} 
           onClick={() => setWorkspaceOpen(!workspaceOpen)}
        >
           <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' }}>Workspace</span>
              <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{currentRole}</span>
           </div>
           {workspaceOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {workspaceOpen && (
           <div className={styles.workspaceDropdown}>
              <div style={{ padding: '8px 12px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                 Switch workspace
              </div>
              {authorizedWorkspaces.map((ws: Role) => (
                 <button 
                    key={ws}
                    className={`${styles.workspaceOption} ${currentRole === ws ? styles.workspaceOptionActive : ''}`}
                    onClick={() => {
                       setRole(ws);
                       setWorkspaceOpen(false);
                    }}
                 >
                    {ws}
                 </button>
              ))}
           </div>
        )}
      </div>
      
      <nav className={styles.nav}>
        {visibleNav.map((item) => {
          const Icon = item.icon;
          const isActive = pathname.startsWith(item.href) && 
            (item.href !== "/dashboard" || pathname === "/dashboard");
            
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
