import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Globe, Users, Briefcase, Activity, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
      <header>
        <h2>Organizational Command Center</h2>
        <p style={{ color: 'var(--text-muted)' }}>Global overview of the OnBeeX Sales Platform ecosystem.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-3)' }}>
        <Link href="/dashboard/organization" style={{ textDecoration: 'none', color: 'inherit' }}>
          <Card style={{ cursor: 'pointer', transition: 'box-shadow 0.2s', ':hover': { boxShadow: '0 4px 12px rgba(0,0,0,0.1)' } } as any}>
             <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-2)' }}>
              <Users size={16} color="var(--text-muted)" />
              <span style={{ fontWeight: 500, fontSize: '0.875rem' }}>Total Personnel</span>
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>24</div>
          </Card>
        </Link>
        <Link href="/dashboard/businesses" style={{ textDecoration: 'none', color: 'inherit' }}>
          <Card style={{ cursor: 'pointer', transition: 'box-shadow 0.2s' } as any}>
             <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-2)' }}>
              <Briefcase size={16} color="var(--text-muted)" />
              <span style={{ fontWeight: 500, fontSize: '0.875rem' }}>Active Businesses</span>
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>1,204</div>
          </Card>
        </Link>
        <Card>
           <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-2)' }}>
            <Globe size={16} color="var(--text-muted)" />
            <span style={{ fontWeight: 500, fontSize: '0.875rem' }}>Regions</span>
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>4</div>
        </Card>
        <Card>
           <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-2)' }}>
            <Activity size={16} color="var(--text-muted)" />
            <span style={{ fontWeight: 500, fontSize: '0.875rem' }}>System Health</span>
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--success)' }}>100%</div>
        </Card>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--spacing-3)' }}>
        <style dangerouslySetInnerHTML={{__html: `
          @media (min-width: 1024px) {
            .admin-dashboard-grid { grid-template-columns: 1fr 1fr !important; }
          }
        `}} />
        <div className="admin-dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--spacing-3)' }}>
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-3)' }}>
              <h3 style={{ margin: 0 }}>Organizational Tree</h3>
              <Link href="/dashboard/organization">
                <Button variant="ghost" size="sm">Manage Users</Button>
              </Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)', paddingLeft: 'var(--spacing-2)', borderLeft: '2px solid var(--border-color)' }}>
               <div><Badge variant="neutral">Manager</Badge> Robert Fox</div>
               <div style={{ paddingLeft: 'var(--spacing-3)' }}>
                  <div><Badge variant="neutral">Team Lead</Badge> Wade Warren</div>
                  <div style={{ paddingLeft: 'var(--spacing-3)' }}>
                     <div>↳ <Badge variant="neutral">Specialist</Badge> Esther Howard (4 Businesses)</div>
                     <div>↳ <Badge variant="neutral">Specialist</Badge> Jacob Jones (1 Business)</div>
                  </div>
               </div>
               <div style={{ paddingLeft: 'var(--spacing-3)', marginTop: 'var(--spacing-2)' }}>
                  <div><Badge variant="neutral">Team Lead</Badge> Guy Hawkins</div>
                  <div style={{ paddingLeft: 'var(--spacing-3)' }}>
                     <div>↳ <Badge variant="neutral">Specialist</Badge> Bessie Cooper (1 Business)</div>
                  </div>
               </div>
            </div>
          </Card>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
            <Card style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-2)' }}>
                <h3 style={{ margin: 0, color: 'white' }}>Promotion Queue</h3>
                <ShieldCheck size={20} color="white" />
              </div>
              <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)', marginBottom: 'var(--spacing-4)' }}>1 Specialist has met the prototype promotion criteria for Team Lead.</p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', padding: 'var(--spacing-3)', borderRadius: 'var(--radius-sm)' }}>
                 <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 600 }}>Esther Howard</span>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)' }}>Eligible for: Team Lead</span>
                 </div>
                 <Link href="/dashboard/progression">
                   <Button style={{ backgroundColor: 'white', color: 'var(--primary)' }} size="sm">Review Progress</Button>
                 </Link>
              </div>
            </Card>

            <Card>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-3)' }}>
                 <h3 style={{ margin: 0 }}>Total Commission Generation</h3>
                 <Link href="/dashboard/commissions">
                   <Button variant="ghost" size="sm">Ledger</Button>
                 </Link>
               </div>
               <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 'var(--spacing-2)', borderBottom: '1px solid var(--border-color)' }}>
                     <span style={{ color: 'var(--text-muted)' }}>Specialists Total</span>
                     <span style={{ fontWeight: 600 }}>₦14,400</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 'var(--spacing-2)', borderBottom: '1px solid var(--border-color)' }}>
                     <span style={{ color: 'var(--text-muted)' }}>Team Leads Total</span>
                     <span style={{ fontWeight: 600 }}>₦1,800</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 'var(--spacing-2)', borderBottom: '1px solid var(--border-color)' }}>
                     <span style={{ color: 'var(--text-muted)' }}>Managers Total</span>
                     <span style={{ fontWeight: 600 }}>₦720</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <span style={{ color: 'var(--success)', fontWeight: 600 }}>Company Retained</span>
                     <span style={{ fontWeight: 700, fontSize: '1.25rem' }}>₦19,080</span>
                  </div>
               </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
