"use client";

import { useRole } from "@/context/RoleContext";
import { Card } from "@/components/ui/Card";
import { Table, Th, Td, Tr } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { COMMISSION_RATES, MOCK_COMMISSIONS, MOCK_BUSINESSES } from "@/data/mockDatabase";
import { Wallet } from "lucide-react";

export default function CommissionsPage() {
  const { currentRole } = useRole();

  const roleEarningMap: Record<string, number> = {
    "Sales Specialist": COMMISSION_RATES.salesRep,
    "Team Lead": COMMISSION_RATES.teamLead,
    "Manager": COMMISSION_RATES.manager,
    "Admin": COMMISSION_RATES.company,
  };

  const earningPerCommission = roleEarningMap[currentRole] || 0;
  const totalEarned = MOCK_COMMISSIONS.length * earningPerCommission;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
      <header>
        <h2>Commissions & Earnings</h2>
        <p style={{ color: 'var(--text-muted)' }}>View your wallet earnings generated from business activations.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--spacing-3)' }}>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-2)' }}>
            <Wallet size={20} color="var(--success)" />
            <span style={{ fontWeight: 600 }}>Total Earnings</span>
          </div>
          <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>₦{totalEarned.toLocaleString()}</div>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>From {MOCK_COMMISSIONS.length} successful wallet activations</div>
        </Card>
        
        {currentRole !== "Sales Specialist" && (
           <Card>
             <h3 style={{ marginBottom: 'var(--spacing-3)' }}>Commission Rollup Hierarchy</h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                   <span>Business Wallet Activation</span>
                   <span style={{ fontWeight: 600 }}>₦{COMMISSION_RATES.walletOpeningTotal}</span>
                </div>
                <div style={{ borderLeft: '2px solid var(--border-color)', marginLeft: 'var(--spacing-2)', paddingLeft: 'var(--spacing-2)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>↳ Sales Specialist (40%)</span>
                      <span>₦{COMMISSION_RATES.salesRep}</span>
                   </div>
                   <div style={{ display: 'flex', justifyContent: 'space-between', color: currentRole === "Team Lead" ? 'var(--text-main)' : undefined, fontWeight: currentRole === "Team Lead" ? 600 : undefined }}>
                      <span>↳ Team Lead (5%)</span>
                      <span>₦{COMMISSION_RATES.teamLead}</span>
                   </div>
                   <div style={{ display: 'flex', justifyContent: 'space-between', color: currentRole === "Manager" ? 'var(--text-main)' : undefined, fontWeight: currentRole === "Manager" ? 600 : undefined }}>
                      <span>↳ Manager (2%)</span>
                      <span>₦{COMMISSION_RATES.manager}</span>
                   </div>
                   <div style={{ display: 'flex', justifyContent: 'space-between', color: currentRole === "Admin" ? 'var(--success)' : undefined, fontWeight: currentRole === "Admin" ? 600 : undefined }}>
                      <span>↳ Company Retained (53%)</span>
                      <span>₦{COMMISSION_RATES.company}</span>
                   </div>
                </div>
             </div>
           </Card>
        )}
      </div>

      <Card>
        <h3 style={{ marginBottom: 'var(--spacing-3)' }}>Transaction History</h3>
        {MOCK_COMMISSIONS.length === 0 ? (
           <div style={{ padding: 'var(--spacing-5)', textAlign: 'center', color: 'var(--text-muted)' }}>
              No commissions generated yet.
           </div>
        ) : (
           <Table>
             <thead>
               <Tr>
                 <Th>Date</Th>
                 <Th>Business</Th>
                 <Th>Transaction Type</Th>
                 <Th>Your Earning</Th>
                 <Th>Status</Th>
               </Tr>
             </thead>
             <tbody>
               {MOCK_COMMISSIONS.map(c => {
                  const business = MOCK_BUSINESSES.find(b => b.id === c.businessId);
                  return (
                    <Tr key={c.id}>
                      <Td>{c.date}</Td>
                      <Td style={{ fontWeight: 500 }}>{business?.name || "Unknown"}</Td>
                      <Td>{c.type}</Td>
                      <Td style={{ fontWeight: 600, color: 'var(--success)' }}>+₦{earningPerCommission.toLocaleString()}</Td>
                      <Td><Badge variant="success">Paid to Wallet</Badge></Td>
                    </Tr>
                  );
               })}
             </tbody>
           </Table>
        )}
      </Card>
    </div>
  );
}
