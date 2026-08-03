"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Table, Th, Td, Tr } from "@/components/ui/Table";
import { MOCK_BUSINESSES, MOCK_USERS } from "@/data/mockDatabase";
import { useRole } from "@/context/RoleContext";
import { Copy, Share2, QrCode, ArrowRight, Users } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ReferralsPage() {
  const { currentRole } = useRole();
  const me = MOCK_USERS.specialists[0]; // Assuming Esther is the logged-in user
  
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const referralLink = `onbeex.com/join/${me.referralCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Determine data scope based on role
  // Specialist: only me. Team Lead/Manager/Admin: Mocking aggregate views for prototype
  const isSpecialist = currentRole === "Sales Specialist";
  const displayedBusinesses = isSpecialist 
    ? MOCK_BUSINESSES.filter(b => b.referredByUserId === me.id)
    : MOCK_BUSINESSES.filter(b => b.acquisitionSource === "Referral"); // all referrals for higher roles

  const totalReferred = isSpecialist ? 50 : 240;
  const registered = displayedBusinesses.length; // Actually the mock data only has a few, but we use them as the table source
  const onboarding = displayedBusinesses.filter(b => b.lifecycleStatus === "Onboarding").length;
  const activated = displayedBusinesses.filter(b => b.lifecycleStatus === "Activated").length;
  const subscribed = displayedBusinesses.filter(b => b.lifecycleStatus === "Subscribed").length;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Activated":
      case "Subscribed": return "success";
      case "Onboarding": return "warning";
      default: return "neutral";
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-5)' }}>
      <header>
        <h2>{isSpecialist ? "My Referrals" : currentRole === "Team Lead" ? "Team Referrals" : "Organization Acquisition"}</h2>
        <p style={{ color: 'var(--text-muted)' }}>
          {isSpecialist 
            ? "Manage your personal acquisition pipeline and referral conversions." 
            : "Monitor acquisition performance and identify bottlenecks across your organization."}
        </p>
      </header>

      {/* Specialist specific: Identity & Quick Actions */}
      {isSpecialist && (
        <Card style={{ backgroundColor: 'white' }}>
          <h3 style={{ marginBottom: 'var(--spacing-1)' }}>Your Referral Identity</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: 'var(--spacing-4)' }}>
            Share this link to automatically attribute new businesses to your portfolio.
          </p>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)' }}>
            <div style={{ backgroundColor: 'var(--bg-color)', padding: '10px 16px', borderRadius: 'var(--radius-sm)', fontSize: '1.125rem', fontWeight: 500, fontFamily: 'monospace', flex: 1, border: '1px solid var(--border-color)' }}>
              {referralLink}
            </div>
            <Button onClick={handleCopy} variant="outline">
              {copied ? "Copied!" : <><Copy size={16}/> Copy Link</>}
            </Button>
            <Button variant="outline" onClick={() => alert('Native share dialog triggered')}>
              <Share2 size={16} /> Share
            </Button>
            <Button onClick={() => setShowQR(true)}>
              <QrCode size={16} /> View QR
            </Button>
          </div>
        </Card>
      )}

      {/* KPI Funnel */}
      <Card>
        <h3 style={{ marginBottom: 'var(--spacing-4)' }}>Acquisition Funnel</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-color)', padding: 'var(--spacing-4)', borderRadius: 'var(--radius-md)' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>{totalReferred}</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500 }}>Referred</div>
          </div>
          <ArrowRight color="var(--border-color)" />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>{isSpecialist ? 38 : 185}</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500 }}>Registered</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--success)' }}>76% conv</div>
          </div>
          <ArrowRight color="var(--border-color)" />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>{isSpecialist ? 27 : 140}</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500 }}>Onboarding</div>
          </div>
          <ArrowRight color="var(--border-color)" />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>{isSpecialist ? 18 : 95}</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500 }}>Activated</div>
          </div>
          <ArrowRight color="var(--border-color)" />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>{isSpecialist ? 12 : 70}</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500 }}>Subscribed</div>
          </div>
        </div>
      </Card>

      {/* Needs Attention (For Higher Roles) */}
      {!isSpecialist && (
        <Card style={{ borderColor: 'var(--warning)', borderWidth: '2px' }}>
           <h3 style={{ marginBottom: 'var(--spacing-3)' }}>Businesses Requiring Intervention</h3>
           <Table>
             <thead>
               <Tr>
                 <Th>Business</Th>
                 <Th>Specialist</Th>
                 <Th>Issue</Th>
                 <Th>Action</Th>
               </Tr>
             </thead>
             <tbody>
               <Tr>
                 <Td style={{ fontWeight: 500 }}>Global Tech Ltd</Td>
                 <Td>Esther Howard</Td>
                 <Td style={{ color: 'var(--warning)' }}>Onboarding stalled (14 days)</Td>
                 <Td><Button variant="outline" size="sm">Review</Button></Td>
               </Tr>
               <Tr>
                 <Td style={{ fontWeight: 500 }}>Prime Logistics</Td>
                 <Td>Jacob Jones</Td>
                 <Td style={{ color: 'var(--warning)' }}>Activation pending verification</Td>
                 <Td><Button variant="outline" size="sm">Review</Button></Td>
               </Tr>
             </tbody>
           </Table>
        </Card>
      )}

      {/* Referral Activity Table / Mobile Cards */}
      <Card>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-4)', gap: 'var(--spacing-2)' }}>
           <h3 style={{ margin: 0 }}>Referral Activity</h3>
           <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
              <select style={{ padding: '6px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', backgroundColor: 'white' }} aria-label="Filter status">
                 <option>All Statuses</option>
                 <option>Onboarding</option>
                 <option>Activated</option>
              </select>
           </div>
        </div>

        {displayedBusinesses.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 'var(--spacing-6)', color: 'var(--text-muted)' }}>
            <Users size={48} color="var(--border-color)" style={{ margin: '0 auto var(--spacing-3)' }} />
            <p style={{ fontWeight: 500, fontSize: '1.125rem', marginBottom: 'var(--spacing-1)', color: 'var(--text-color)' }}>You haven't referred a business yet.</p>
            <p style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-4)' }}>Share your referral link with a business owner to start building your pipeline.</p>
            {isSpecialist && <Button onClick={handleCopy}><Copy size={16}/> Share referral link</Button>}
          </div>
        ) : (
          <>
            <div className="desktop-table">
              <Table>
                <thead>
                  <Tr>
                    <Th>Business</Th>
                    {!isSpecialist && <Th>Specialist</Th>}
                    <Th>Date Referred</Th>
                    <Th>Lifecycle Stage</Th>
                    <Th>Commission Status</Th>
                    <Th>Profile</Th>
                  </Tr>
                </thead>
                <tbody>
                  {displayedBusinesses.map(b => (
                    <Tr key={b.id}>
                      <Td style={{ fontWeight: 500 }}>{b.name}</Td>
                      {!isSpecialist && <Td>{b.specialistId === "S1" ? "Esther Howard" : b.specialistId === "S2" ? "Jacob Jones" : "Bessie Cooper"}</Td>}
                      <Td>{b.onbDate}</Td>
                      <Td>
                        <Badge variant={getStatusBadge(b.lifecycleStatus || "Registered")}>
                          {b.lifecycleStatus}
                        </Badge>
                      </Td>
                      <Td>
                        <Link href="/dashboard/commissions" style={{ color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 500 }}>
                          {b.lifecycleStatus === "Subscribed" || b.lifecycleStatus === "Activated" ? "Pending Payout" : "Not Eligible"}
                        </Link>
                      </Td>
                      <Td>
                        <Link href={`/dashboard/businesses/${b.id}`}>
                          <Button variant="ghost" size="sm">View 360°</Button>
                        </Link>
                      </Td>
                    </Tr>
                  ))}
                </tbody>
              </Table>
            </div>

            <div className="mobile-card-list">
              {displayedBusinesses.map(b => (
                <div key={b.id} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)', padding: 'var(--spacing-3)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--spacing-3)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ fontWeight: 600, fontSize: '1rem' }}>{b.name}</div>
                    <Badge variant={getStatusBadge(b.lifecycleStatus || "Registered")}>{b.lifecycleStatus}</Badge>
                  </div>
                  {!isSpecialist && <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Rep: {b.specialistId === "S1" ? "Esther Howard" : "Jacob Jones"}</div>}
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Referred: {b.onbDate}</div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 500, color: b.lifecycleStatus === "Activated" ? 'var(--success)' : 'var(--text-muted)' }}>
                    Commission: {b.lifecycleStatus === "Subscribed" || b.lifecycleStatus === "Activated" ? "Pending Payout" : "Not Eligible"}
                  </div>
                  <Link href={`/dashboard/businesses/${b.id}`} style={{ marginTop: 'var(--spacing-2)' }}>
                    <Button variant="outline" fullWidth size="sm">View Business</Button>
                  </Link>
                </div>
              ))}
            </div>
          </>
        )}
      </Card>

      {/* QR Modal */}
      {showQR && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} onClick={() => setShowQR(false)}>
           <div style={{ backgroundColor: 'white', padding: 'var(--spacing-6)', borderRadius: 'var(--radius-lg)', maxWidth: '400px', width: '90%', textAlign: 'center' }} onClick={e => e.stopPropagation()}>
              <h2 style={{ marginBottom: 'var(--spacing-2)' }}>Your OnBeeX referral QR</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--spacing-4)' }}>Scan to register with OnBeeX</p>
              
              <div style={{ width: '200px', height: '200px', backgroundColor: '#f0f0f0', margin: '0 auto var(--spacing-4)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 'var(--radius-sm)' }}>
                 <QrCode size={120} color="var(--primary)" />
              </div>
              
              <div style={{ fontSize: '1.125rem', fontFamily: 'monospace', color: 'var(--text-color)', marginBottom: 'var(--spacing-4)', wordBreak: 'break-all' }}>
                 {referralLink}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-2)', justifyContent: 'center' }}>
                 <Button onClick={() => alert('QR Downloaded')}>Download QR</Button>
                 <Button variant="outline" onClick={() => setShowQR(false)}>Close</Button>
              </div>
           </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        .mobile-card-list { display: none; }
        @media (max-width: 768px) {
          .desktop-table { display: none; }
          .mobile-card-list { display: flex; flex-direction: column; }
        }
      `}} />
    </div>
  );
}
