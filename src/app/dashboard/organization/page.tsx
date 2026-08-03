"use client";

import { useRole } from "@/context/RoleContext";
import { Card } from "@/components/ui/Card";
import { Table, Th, Td, Tr } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MOCK_USERS } from "@/data/mockDatabase";

export default function OrganizationPage() {
  const { currentRole } = useRole();

  if (currentRole === "Sales Specialist" || currentRole === "Team Lead") {
    return (
      <Card>
        <div style={{ textAlign: 'center', padding: 'var(--spacing-6)' }}>
           <h3 style={{ marginBottom: 'var(--spacing-2)' }}>Permission Restricted</h3>
           <p style={{ color: 'var(--text-muted)' }}>You do not have permission to view the global organization structure.</p>
        </div>
      </Card>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
      <header>
        <h2>Organizational Hierarchy</h2>
        <p style={{ color: 'var(--text-muted)' }}>Drill down into teams, specialists, and businesses.</p>
      </header>

      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-4)' }}>
           <h3>All Teams (Manager: Robert Fox)</h3>
           <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
              <Button variant="outline" size="sm">Export CSV</Button>
              <Button size="sm">Add Team Lead</Button>
           </div>
        </div>

        <Table>
          <thead>
            <Tr>
              <Th>Level</Th>
              <Th>Name</Th>
              <Th>Reports To</Th>
              <Th>Direct Reports</Th>
              <Th>Performance</Th>
              <Th>Action</Th>
            </Tr>
          </thead>
          <tbody>
            {MOCK_USERS.teamLeads.map(tl => (
              <Tr key={tl.id}>
                <Td><Badge variant="info">Team Lead</Badge></Td>
                <Td style={{ fontWeight: 600 }}>{tl.name}</Td>
                <Td>Robert Fox</Td>
                <Td>{MOCK_USERS.specialists.filter(s => s.teamLeadId === tl.id).length} Specialists</Td>
                <Td><Badge variant="success">Performing</Badge></Td>
                <Td><Button variant="ghost" size="sm">Manage</Button></Td>
              </Tr>
            ))}
            {MOCK_USERS.specialists.map(s => {
               const lead = MOCK_USERS.teamLeads.find(tl => tl.id === s.teamLeadId);
               return (
                  <Tr key={s.id}>
                    <Td><Badge variant="neutral">Specialist</Badge></Td>
                    <Td>{s.name}</Td>
                    <Td>{lead?.name}</Td>
                    <Td>{s.totalBusinesses} Businesses</Td>
                    <Td><Badge variant={s.totalBusinesses >= 4 ? "success" : "warning"}>{s.totalBusinesses >= 4 ? "On Track" : "Needs Coaching"}</Badge></Td>
                    <Td><Button variant="ghost" size="sm">Manage</Button></Td>
                  </Tr>
               );
            })}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}
