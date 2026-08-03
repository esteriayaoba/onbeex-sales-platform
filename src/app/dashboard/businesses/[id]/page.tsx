"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MOCK_BUSINESSES } from "@/data/mockDatabase";
import { ArrowLeft, Building2, MapPin, Calendar, Clock, DollarSign, FileText } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function BusinessProfilePage() {
  const params = useParams();
  const id = params.id as string;
  const business = MOCK_BUSINESSES.find(b => b.id === id) || MOCK_BUSINESSES[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)' }}>
        <Link href="/dashboard/businesses">
           <Button variant="ghost" size="sm" style={{ padding: 'var(--spacing-1)' }}><ArrowLeft size={20} /></Button>
        </Link>
        <div>
           <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}>
             <h2>{business.name}</h2>
             <Badge variant={business.status === "Active" ? "success" : "warning"}>{business.status}</Badge>
           </div>
           <p style={{ color: 'var(--text-muted)' }}>{business.industry} • Onboarded: {business.onbDate}</p>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--spacing-4)' }}>
         <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
            <Card>
               <h3 style={{ marginBottom: 'var(--spacing-3)' }}>Overview</h3>
               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-3)' }}>
                  <div>
                     <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 'var(--spacing-1)' }}>Primary Contact</div>
                     <div style={{ fontWeight: 500 }}>Jane Doe</div>
                     <div style={{ fontSize: '0.875rem' }}>jane.doe@example.com</div>
                  </div>
                  <div>
                     <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 'var(--spacing-1)' }}>Location</div>
                     <div style={{ fontWeight: 500, display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={14}/> Lagos, Nigeria</div>
                  </div>
               </div>
            </Card>

            <Card>
               <h3 style={{ marginBottom: 'var(--spacing-3)' }}>Activity Timeline</h3>
               <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
                  <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
                     <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                        <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'var(--primary)' }} />
                        <div style={{ width: 2, height: '100%', backgroundColor: 'var(--border-color)', minHeight: '30px' }} />
                     </div>
                     <div>
                        <div style={{ fontWeight: 500 }}>Implementation Completed</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>2 days ago</div>
                     </div>
                  </div>
                  <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
                     <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                        <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'var(--primary)' }} />
                     </div>
                     <div>
                        <div style={{ fontWeight: 500 }}>Master Agreement Signed</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>1 week ago</div>
                     </div>
                  </div>
               </div>
            </Card>
         </div>

         <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
            <Card>
               <h3 style={{ marginBottom: 'var(--spacing-3)' }}>Quick Actions</h3>
               <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
                  <Button variant="outline" fullWidth style={{ justifyContent: 'flex-start' }}><FileText size={16} /> View Agreement</Button>
                  <Button variant="outline" fullWidth style={{ justifyContent: 'flex-start' }}><Clock size={16} /> Schedule Visit</Button>
                  <Button variant="outline" fullWidth style={{ justifyContent: 'flex-start' }}><DollarSign size={16} /> View Commission</Button>
               </div>
            </Card>

            <Card style={{ borderColor: business.acquisitionSource === 'Referral' ? 'var(--primary)' : 'var(--border-color)', borderWidth: business.acquisitionSource === 'Referral' ? '2px' : '1px' }}>
               <h3 style={{ marginBottom: 'var(--spacing-3)' }}>Acquisition</h3>
               <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                     <span style={{ color: 'var(--text-muted)' }}>Source</span>
                     <span style={{ fontWeight: 500 }}>{business.acquisitionSource || "Direct"}</span>
                  </div>
                  {business.acquisitionSource === "Referral" && (
                     <>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                           <span style={{ color: 'var(--text-muted)' }}>Referred by</span>
                           <span style={{ fontWeight: 500 }}>{business.referredByUserId === "S1" ? "Esther Howard" : business.referredByUserId === "S2" ? "Jacob Jones" : "Bessie Cooper"} — Sales Specialist</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                           <span style={{ color: 'var(--text-muted)' }}>Referral code</span>
                           <span style={{ fontWeight: 500, fontFamily: 'monospace', backgroundColor: 'var(--bg-color)', padding: '2px 6px', borderRadius: '4px' }}>{business.referralCode}</span>
                        </div>
                     </>
                  )}
               </div>
            </Card>

            <Card>
               <h3 style={{ marginBottom: 'var(--spacing-3)' }}>Team Assignment</h3>
               <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                     <span style={{ color: 'var(--text-muted)' }}>Specialist</span>
                     <span style={{ fontWeight: 500 }}>{business.specialistId === "S1" ? "Esther Howard" : business.specialistId === "S2" ? "Jacob Jones" : "Bessie Cooper"}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                     <span style={{ color: 'var(--text-muted)' }}>Team Lead</span>
                     <span style={{ fontWeight: 500 }}>Wade Warren</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                     <span style={{ color: 'var(--text-muted)' }}>Manager</span>
                     <span style={{ fontWeight: 500 }}>Robert Fox</span>
                  </div>
               </div>
            </Card>
         </div>
      </div>
    </div>
  );
}
