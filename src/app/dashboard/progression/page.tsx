"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MOCK_USERS } from "@/data/mockDatabase";
import { Trophy, TrendingUp, CheckCircle2, ChevronRight, ShieldCheck, Target } from "lucide-react";
import Link from "next/link";
import { useRole } from "@/context/RoleContext";

export default function ProgressionPage() {
  const { currentRole } = useRole();
  
  // Hardcoded for demo/prototype
  const targetSpecialist = MOCK_USERS.specialists[0]; // Esther Howard
  
  const metrics = {
    activeBusinesses: 4,
    targetBusinesses: 10,
    monthlyCommission: 7200,
    targetCommission: 15000,
    retentionRate: 95,
    targetRetention: 90
  };

  const isEligible = metrics.activeBusinesses >= metrics.targetBusinesses && metrics.monthlyCommission >= metrics.targetCommission;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
      <header>
        <h2>Career Progression</h2>
        <p style={{ color: 'var(--text-muted)' }}>Track your trajectory toward the next promotion tier.</p>
      </header>

      <Card style={{ backgroundColor: 'var(--primary)', color: 'white', padding: 'var(--spacing-6)' }}>
         <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 'var(--spacing-4)' }}>
            <div>
               <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-2)' }}>
                  <Trophy size={24} color="white" />
                  <h3 style={{ color: 'white', margin: 0, fontSize: '1.5rem' }}>{targetSpecialist.name}</h3>
               </div>
               <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.125rem', marginBottom: 'var(--spacing-1)' }}>Current Level: <strong style={{ color: 'white' }}>Sales Specialist</strong></p>
               <p style={{ color: 'rgba(255,255,255,0.8)' }}>Working towards: <strong style={{ color: 'white' }}>Team Lead</strong></p>
            </div>
            
            <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
               <div style={{ alignSelf: 'flex-end', marginBottom: 'var(--spacing-2)' }}>
                  <Badge variant={isEligible ? "success" : "warning"}>
                     {isEligible ? "Eligible for Promotion" : "In Progress"}
                  </Badge>
               </div>
               <div style={{ fontSize: '2.5rem', fontWeight: 800 }}>40%</div>
               <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)' }}>Overall Completion</div>
            </div>
         </div>
      </Card>

      <h3>Promotion Requirements</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-4)' }}>
         
         {/* Metric 1 */}
         <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-3)' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}>
                  <div style={{ backgroundColor: 'var(--bg-color)', padding: '8px', borderRadius: 'var(--radius-sm)' }}>
                     <Target size={20} color="var(--primary)" />
                  </div>
                  <div>
                     <div style={{ fontWeight: 600 }}>Active Businesses</div>
                     <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Required: {metrics.targetBusinesses}</div>
                  </div>
               </div>
               <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                  {metrics.activeBusinesses} <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 400 }}>/ {metrics.targetBusinesses}</span>
               </div>
            </div>
            
            <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--border-color)', borderRadius: '4px', overflow: 'hidden' }}>
               <div style={{ width: `${(metrics.activeBusinesses / metrics.targetBusinesses) * 100}%`, height: '100%', backgroundColor: 'var(--primary)' }} />
            </div>
         </Card>

         {/* Metric 2 */}
         <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-3)' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}>
                  <div style={{ backgroundColor: 'var(--bg-color)', padding: '8px', borderRadius: 'var(--radius-sm)' }}>
                     <TrendingUp size={20} color="var(--primary)" />
                  </div>
                  <div>
                     <div style={{ fontWeight: 600 }}>Monthly Commission</div>
                     <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Required: ₦{metrics.targetCommission.toLocaleString()}</div>
                  </div>
               </div>
               <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                  ₦{metrics.monthlyCommission.toLocaleString()} <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 400 }}>/ ₦{metrics.targetCommission.toLocaleString()}</span>
               </div>
            </div>
            
            <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--border-color)', borderRadius: '4px', overflow: 'hidden' }}>
               <div style={{ width: `${(metrics.monthlyCommission / metrics.targetCommission) * 100}%`, height: '100%', backgroundColor: 'var(--primary)' }} />
            </div>
         </Card>

         {/* Metric 3 */}
         <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-3)' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}>
                  <div style={{ backgroundColor: 'rgba(0, 196, 140, 0.1)', padding: '8px', borderRadius: 'var(--radius-sm)' }}>
                     <CheckCircle2 size={20} color="var(--success)" />
                  </div>
                  <div>
                     <div style={{ fontWeight: 600 }}>Business Retention</div>
                     <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Required: {metrics.targetRetention}%</div>
                  </div>
               </div>
               <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                  {metrics.retentionRate}% <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 400 }}>/ {metrics.targetRetention}%</span>
               </div>
            </div>
            
            <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--border-color)', borderRadius: '4px', overflow: 'hidden' }}>
               <div style={{ width: '100%', height: '100%', backgroundColor: 'var(--success)' }} />
            </div>
         </Card>

      </div>

      {(currentRole === 'Admin' || currentRole === 'Manager') && (
         <Card style={{ marginTop: 'var(--spacing-4)', border: '1px solid var(--border-color)' }}>
            <h3 style={{ marginBottom: 'var(--spacing-3)' }}>Managerial Actions</h3>
            <div style={{ display: 'flex', gap: 'var(--spacing-3)', flexWrap: 'wrap' }}>
               <Button variant="primary" disabled={!isEligible}>Approve Promotion to Team Lead</Button>
               <Button variant="outline">Schedule Review</Button>
            </div>
            {!isEligible && (
               <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 'var(--spacing-2)' }}>Specialist has not met all prototype metrics for automatic promotion eligibility.</p>
            )}
         </Card>
      )}
    </div>
  );
}
