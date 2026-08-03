"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useRole, Role } from "@/context/RoleContext";
import { Briefcase, Users, Building, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import styles from "./WorkspaceSelection.module.css";

const WORKSPACES = [
  {
    id: "Sales Specialist",
    title: "Sales Specialist",
    icon: Briefcase,
    desc: "Manage your businesses, visits, onboarding and commissions."
  },
  {
    id: "Team Lead",
    title: "Team Lead",
    icon: Users,
    desc: "Manage your specialists, team performance and customer onboarding."
  },
  {
    id: "Manager",
    title: "Manager",
    icon: Building,
    desc: "Oversee teams, business activation, revenue and organizational performance."
  },
  {
    id: "Admin",
    title: "Admin",
    icon: ShieldCheck,
    desc: "Manage the sales organization, users, businesses, commissions and platform operations."
  }
];

export default function WorkspaceSelectionPage() {
  const router = useRouter();
  const { authorizedWorkspaces, setRole } = useRole();
  const [selected, setSelected] = useState<Role | null>(null);

  const handleContinue = () => {
    if (selected) {
      setRole(selected);
      router.push("/dashboard");
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.logoArea}>
          <img src="/logo.png" alt="OnBeeX Logo" width={32} height={32} style={{ borderRadius: 8, objectFit: 'contain' }} />
          <span style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.5px' }}>OnBeeX</span>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.titleArea}>
          <h1>Choose your workspace</h1>
          <p>Select the workspace that matches your role to continue.</p>
        </div>

        <div className={styles.grid}>
          {WORKSPACES.map(ws => {
             const isAuthorized = authorizedWorkspaces.includes(ws.id as Role);
             const isSelected = selected === ws.id;

             return (
                <div 
                   key={ws.id} 
                   className={`${styles.card} ${isSelected ? styles.cardSelected : ''}`}
                   style={{ opacity: isAuthorized ? 1 : 0.5, cursor: isAuthorized ? 'pointer' : 'not-allowed' }}
                   onClick={() => isAuthorized && setSelected(ws.id as Role)}
                >
                   <div className={styles.cardHeader}>
                      <div className={styles.iconWrapper}>
                         <ws.icon size={18} />
                      </div>
                      {ws.title}
                   </div>
                   <div className={styles.cardDesc}>
                      {ws.desc}
                   </div>
                   {isSelected && <CheckCircle2 size={20} className={styles.checkIcon} />}
                </div>
             );
          })}
        </div>

        <div className={styles.actions}>
           <button 
              className={styles.continueBtn} 
              disabled={!selected}
              onClick={handleContinue}
           >
              Continue to {selected || "Workspace"} <ArrowRight size={18} />
           </button>
        </div>
      </main>
    </div>
  );
}
