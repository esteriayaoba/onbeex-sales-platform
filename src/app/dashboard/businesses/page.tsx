"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Table, Th, Td, Tr } from "@/components/ui/Table";
import { MOCK_BUSINESSES } from "@/data/mockDatabase";
import Link from "next/link";
import { Search } from "lucide-react";

export default function BusinessesPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
           <h2>Businesses</h2>
           <p style={{ color: 'var(--text-muted)' }}>Manage all registered businesses in your purview.</p>
        </div>
        <Link href="/dashboard/onboarding">
           <Button>Register New Business</Button>
        </Link>
      </header>

      <Card>
         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-color)', padding: 'var(--spacing-1) var(--spacing-2)', borderRadius: 'var(--radius-sm)', width: '300px' }}>
               <Search size={16} color="var(--text-muted)" />
               <input type="text" placeholder="Search businesses..." style={{ border: 'none', outline: 'none', marginLeft: 'var(--spacing-1)', width: '100%', fontSize: '0.875rem' }} />
            </div>
            <Button variant="outline">Filter</Button>
         </div>

         <Table>
            <thead>
               <Tr>
                  <Th>Name</Th>
                  <Th>Industry</Th>
                  <Th>Onboarded</Th>
                  <Th>Status</Th>
                  <Th>Action</Th>
               </Tr>
            </thead>
            <tbody>
               {MOCK_BUSINESSES.map(b => (
                  <Tr key={b.id}>
                     <Td style={{ fontWeight: 500 }}>{b.name}</Td>
                     <Td>{b.industry}</Td>
                     <Td>{b.onbDate}</Td>
                     <Td><Badge variant={b.status === "Active" ? "success" : b.status === "Onboarding" ? "warning" : "neutral"}>{b.status}</Badge></Td>
                     <Td>
                        <Link href={`/dashboard/businesses/${b.id}`}>
                           <Button variant="ghost" size="sm">View Profile</Button>
                        </Link>
                     </Td>
                  </Tr>
               ))}
            </tbody>
         </Table>
      </Card>
    </div>
  );
}
