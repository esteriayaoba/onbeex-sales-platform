import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Table, Th, Td, Tr } from "@/components/ui/Table";
import { MOCK_USERS, COMMISSION_RATES, MOCK_BUSINESSES } from "@/data/mockDatabase";
import { Users, TrendingUp, AlertCircle, MapPin } from "lucide-react";
import Link from "next/link";
import { determineNextAction } from "@/utils/statusEngine";

export default function TeamLeadDashboard() {
  const teamId = "TL1";
  const myTeam = MOCK_USERS.specialists.filter(s => s.teamLeadId === teamId);
  const teamBusinessIds = MOCK_BUSINESSES.filter(b => myTeam.some(s => s.id === b.specialistId)).map(b => b.id);
  const teamBusinesses = MOCK_BUSINESSES.filter(b => teamBusinessIds.includes(b.id));
  
  const totalTeamBusinesses = teamBusinesses.length;
  const teamCommissions = totalTeamBusinesses * COMMISSION_RATES.teamLead;

  const escalations = teamBusinesses
    .filter(b => b.lifecycleStatus !== "Active" && b.lifecycleStatus !== "Subscribed")
    .map(b => ({
      business: b,
      specialist: myTeam.find(s => s.id === b.specialistId)?.name,
      actionObj: determineNextAction(b.lifecycleStatus || "Registered", b.id)
    }))
    .filter(item => item.actionObj.priority === "Critical" || item.actionObj.priority === "High")
    .slice(0, 3);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
      <header>
        <h2>Team Performance Overview</h2>
        <p style={{ color: 'var(--text-muted)' }}>Manage and improve your Sales Specialists' performance.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--spacing-3)' }}>
        <Link href="/dashboard/organization" style={{ textDecoration: 'none', color: 'inherit' }}>
          <Card style={{ cursor: 'pointer', transition: 'box-shadow 0.2s', ':hover': { boxShadow: '0 4px 12px rgba(0,0,0,0.1)' } } as any}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-2)' }}>
              <Users size={20} color="var(--info)" />
              <span style={{ fontWeight: 600 }}>Active Specialists</span>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>{myTeam.length}</div>
          </Card>
        </Link>
        
        <Link href="/dashboard/referrals" style={{ textDecoration: 'none', color: 'inherit' }}>
          <Card style={{ cursor: 'pointer', transition: 'box-shadow 0.2s' } as any}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-2)' }}>
              <TrendingUp size={20} color="var(--success)" />
              <span style={{ fontWeight: 600 }}>Team Referrals</span>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>{totalTeamBusinesses}</div>
          </Card>
        </Link>

        <Link href="/dashboard/businesses?filter=escalated" style={{ textDecoration: 'none', color: 'inherit' }}>
          <Card style={{ cursor: 'pointer', transition: 'box-shadow 0.2s' } as any}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-2)' }}>
              <AlertCircle size={20} color="var(--warning)" />
              <span style={{ fontWeight: 600 }}>Stuck Onboarding</span>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>{escalations.length}</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Needs intervention</div>
          </Card>
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--spacing-3)' }}>
        <style dangerouslySetInnerHTML={{__html: `
          @media (min-width: 1024px) {
            .tl-dashboard-grid { grid-template-columns: 2fr 1fr !important; }
          }
        `}} />
        <div className="tl-dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--spacing-3)' }}>
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-3)' }}>
              <h3 style={{ margin: 0 }}>Specialist Rankings</h3>
              <Link href="/dashboard/organization">
                <Button variant="ghost" size="sm">View All</Button>
              </Link>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <Table>
                <thead>
                  <Tr>
                    <Th>Specialist</Th>
                    <Th>Businesses</Th>
                    <Th>Status</Th>
                    <Th>Action</Th>
                  </Tr>
                </thead>
                <tbody>
                  {myTeam.map(s => (
                    <Tr key={s.id}>
                      <Td style={{ fontWeight: 500 }}>{s.name}</Td>
                      <Td>{s.totalBusinesses}</Td>
                      <Td>
                        <Badge variant={s.totalBusinesses >= 4 ? "success" : "warning"}>
                          {s.totalBusinesses >= 4 ? "On Track" : "Needs Coaching"}
                        </Badge>
                      </Td>
                      <Td>
                        <Link href={`/dashboard/progression`}>
                           <Button variant="outline" size="sm">Review Progress</Button>
                        </Link>
                      </Td>
                    </Tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </Card>
          
          <Card style={{ borderColor: 'var(--warning)' }}>
            <h3 style={{ marginBottom: 'var(--spacing-3)' }}>Requires Intervention</h3>
            {escalations.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>Your team has no critical blockers right now.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
                {escalations.map((esc, i) => (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)', padding: 'var(--spacing-2)', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--radius-sm)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{esc.business.name}</span>
                      <Badge variant="warning">Stalled</Badge>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Rep: {esc.specialist}</div>
                    <div style={{ fontSize: '0.875rem', marginTop: 'var(--spacing-1)' }}>{esc.actionObj.reason}</div>
                    <Link href={esc.actionObj.destination} style={{ marginTop: 'var(--spacing-1)' }}>
                      <Button size="sm" variant="outline" fullWidth>Intervene</Button>
                    </Link>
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
