import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Table, Th, Td, Tr } from "@/components/ui/Table";
import { MOCK_USERS, MOCK_BUSINESSES } from "@/data/mockDatabase";
import { BarChart3, Building2, Target, AlertCircle } from "lucide-react";
import Link from "next/link";
import { determineNextAction } from "@/utils/statusEngine";

export default function ManagerDashboard() {
  const myTeams = MOCK_USERS.teamLeads;
  const allSpecialists = MOCK_USERS.specialists;
  const allBusinesses = MOCK_BUSINESSES;

  const bottlenecks = allBusinesses
    .filter(b => b.lifecycleStatus !== "Active" && b.lifecycleStatus !== "Subscribed")
    .map(b => ({
      business: b,
      specialist: allSpecialists.find(s => s.id === b.specialistId)?.name,
      team: myTeams.find(tl => tl.id === allSpecialists.find(s => s.id === b.specialistId)?.teamLeadId)?.name,
      actionObj: determineNextAction(b.lifecycleStatus || "Registered", b.id)
    }))
    .filter(item => item.actionObj.priority === "Critical")
    .slice(0, 4);
  
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
      <header>
        <h2>Manager Dashboard</h2>
        <p style={{ color: 'var(--text-muted)' }}>Strategic overview of team performance and regional growth.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--spacing-3)' }}>
        <Link href="/dashboard/organization" style={{ textDecoration: 'none', color: 'inherit' }}>
          <Card style={{ cursor: 'pointer', transition: 'box-shadow 0.2s', ':hover': { boxShadow: '0 4px 12px rgba(0,0,0,0.1)' } } as any}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-2)' }}>
              <Building2 size={20} color="var(--primary)" />
              <span style={{ fontWeight: 600 }}>Total Organizations</span>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>6</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Across 2 teams</div>
          </Card>
        </Link>
        
        <Link href="/dashboard/referrals" style={{ textDecoration: 'none', color: 'inherit' }}>
          <Card style={{ cursor: 'pointer', transition: 'box-shadow 0.2s' } as any}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-2)' }}>
              <Target size={20} color="var(--success)" />
              <span style={{ fontWeight: 600 }}>Activation Rate</span>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>82%</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>MOM growth: +4%</div>
          </Card>
        </Link>

        <Link href="/dashboard/commissions" style={{ textDecoration: 'none', color: 'inherit' }}>
          <Card style={{ cursor: 'pointer', transition: 'box-shadow 0.2s' } as any}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-2)' }}>
              <BarChart3 size={20} color="var(--info)" />
              <span style={{ fontWeight: 600 }}>Revenue Contribution</span>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>₦1.2M</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>MTD</div>
          </Card>
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--spacing-3)' }}>
        <style dangerouslySetInnerHTML={{__html: `
          @media (min-width: 1024px) {
            .mgr-dashboard-grid { grid-template-columns: 2fr 1fr !important; }
          }
        `}} />
        <div className="mgr-dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--spacing-3)' }}>
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-3)' }}>
              <h3 style={{ margin: 0 }}>Team Comparison</h3>
              <Link href="/dashboard/organization">
                <Button variant="ghost" size="sm">View Matrix</Button>
              </Link>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <Table>
                <thead>
                  <Tr>
                    <Th>Team Lead</Th>
                    <Th>Specialists</Th>
                    <Th>Registrations</Th>
                    <Th>Conversion</Th>
                    <Th>Status</Th>
                  </Tr>
                </thead>
                <tbody>
                  {myTeams.map(tl => {
                    const teamSpecs = allSpecialists.filter(s => s.teamLeadId === tl.id);
                    const regs = teamSpecs.reduce((a, b) => a + b.totalBusinesses, 0);
                    return (
                      <Tr key={tl.id}>
                        <Td style={{ fontWeight: 500 }}>{tl.name}</Td>
                        <Td>{teamSpecs.length}</Td>
                        <Td>{regs}</Td>
                        <Td>{regs > 2 ? '85%' : '40%'}</Td>
                        <Td>
                          <Badge variant={regs > 2 ? "success" : "warning"}>
                            {regs > 2 ? "Performing" : "Review"}
                          </Badge>
                        </Td>
                      </Tr>
                    )
                  })}
                </tbody>
              </Table>
            </div>
          </Card>
          
          <Card style={{ borderColor: 'var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-3)' }}>
               <AlertCircle size={20} color="var(--warning)" />
               <h3 style={{ margin: 0 }}>Organizational Bottlenecks</h3>
            </div>
            {bottlenecks.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>The pipeline is flowing perfectly.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
                {bottlenecks.map((bot, i) => (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)', padding: 'var(--spacing-2)', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{bot.business.name}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{bot.team}</span>
                    </div>
                    <div style={{ fontSize: '0.875rem' }}>{bot.actionObj.reason}</div>
                    <div style={{ display: 'flex', gap: 'var(--spacing-2)', marginTop: 'var(--spacing-2)' }}>
                      <Link href={`/dashboard/organization`} style={{ flex: 1 }}>
                        <Button size="sm" variant="outline" fullWidth>Ping Team Lead</Button>
                      </Link>
                      <Link href={bot.actionObj.destination} style={{ flex: 1 }}>
                        <Button size="sm" variant="outline" fullWidth>Review</Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
