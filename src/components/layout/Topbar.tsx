"use client";

import { Search, Bell, HelpCircle, ChevronDown } from "lucide-react";
import styles from "./Topbar.module.css";
import { useRole, Role } from "@/context/RoleContext";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";

export default function Topbar() {
  const { currentRole, user } = useRole();
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className={styles.topbar}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-main)', margin: 0 }}>
          {currentRole} Workspace
        </h2>
      </div>

      <div className={styles.actions}>
        <div className={styles.search}>
          <Search size={18} color="var(--text-muted)" />
          <input 
            type="text" 
            placeholder="Search businesses, customers..." 
            className={styles.searchInput}
          />
        </div>

        <button className={styles.iconBtn}>
          <HelpCircle size={20} />
        </button>
        <button className={styles.iconBtn}>
          <Bell size={20} />
        </button>

        <div style={{ position: 'relative' }}>
          <button 
            className={styles.roleSwitcherBtn} 
            onClick={() => setProfileOpen(!profileOpen)}
            style={{ padding: '4px 12px', gap: '12px' }}
          >
            <div style={{ width: 32, height: 32, borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>
               {user.name.charAt(0)}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
               <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-main)' }}>{user.name}</span>
               <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user.email}</span>
            </div>
            <ChevronDown size={16} color="var(--text-muted)" />
          </button>
          
          {profileOpen && (
            <div className={styles.roleDropdown} style={{ minWidth: '180px' }}>
              <button className={styles.roleOption}>My Profile</button>
              <button className={styles.roleOption}>Account Settings</button>
              <button className={styles.roleOption}>Help</button>
              <div style={{ borderTop: '1px solid var(--border-color)', margin: 'var(--spacing-1) 0' }}></div>
              <button className={styles.roleOption} style={{ color: 'var(--text-main)' }}>Sign out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
