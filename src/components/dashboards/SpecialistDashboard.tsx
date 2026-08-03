"use client";

import { useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MOCK_BUSINESSES, MOCK_COMMISSIONS, MOCK_USERS, COMMISSION_RATES } from "@/data/mockDatabase";
import { Copy, Share2, QrCode, CheckCircle2, ChevronRight, Download, CalendarClock, AlertCircle, Rocket } from "lucide-react";
import { determineNextAction } from "@/utils/statusEngine";
import { calculateSpecialistEarnings } from "@/utils/commissionEngine";
import { SALES_TARGETS } from "@/config/targets";

export default function SpecialistDashboard() {
  const me = MOCK_USERS.specialists[0];
  const myBusinesses = MOCK_BUSINESSES.filter(b => b.specialistId === me.id);
  const activeBusinesses = myBusinesses.filter(b => b.status === "Active").length;
  
  const totalEarned = calculateSpecialistEarnings(me.id, MOCK_COMMISSIONS, MOCK_BUSINESSES);

  const referralLink = `onbeex.com/join/${me.referralCode}`;
  const [copied, setCopied] = useState(false);
  const [qrDownloaded, setQrDownloaded] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQR = () => {
    setQrDownloaded(true);
    setTimeout(() => setQrDownloaded(false), 2000);
  };

  const myReferrals = MOCK_BUSINESSES.filter(b => b.referredByUserId === me.id);
  const referred = 24; // Mock baseline for top of funnel
  const registered = myReferrals.length;
  const onboardingCount = myReferrals.filter(b => b.lifecycleStatus === "Onboarding").length;
  const activated = myReferrals.filter(b => b.lifecycleStatus === "Activated" || b.lifecycleStatus === "Subscribed").length;
  const subscribed = myReferrals.filter(b => b.lifecycleStatus === "Subscribed").length;
  const pendingList = myReferrals.filter(b => b.lifecycleStatus === "Onboarding" || b.lifecycleStatus === "Registered");

  // Determine requiring attention queue using the engine
  const requiringAttention = myBusinesses
    .filter(b => b.lifecycleStatus !== "Active" && b.lifecycleStatus !== "Subscribed")
    .map(b => ({
      business: b,
      actionObj: determineNextAction(b.lifecycleStatus || "Registered", b.id)
    }))
    .sort((a, b) => a.actionObj.priority === "Critical" ? -1 : 1);

  // Operational "Today" Layer Categories
  const followUpsDue = requiringAttention.filter(x => x.actionObj.actionLabel === "Follow Up" || x.actionObj.actionLabel === "Log Visit" || x.actionObj.actionLabel === "Contact Business").length;
  const onboardingsAwaiting = requiringAttention.filter(x => x.actionObj.actionLabel === "Start Onboarding" || x.actionObj.actionLabel === "Complete Agreement" || x.actionObj.actionLabel === "Continue Setup").length;
  const generalActions = requiringAttention.length - followUpsDue - onboardingsAwaiting;

  // Target Progress
  const target = SALES_TARGETS.specialist.monthlyActivationTarget;
  const progressPercent = Math.min(100, Math.round((activeBusinesses / target) * 100));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
      <header>
        <h2 style={{ fontSize: '1.75rem', marginBottom: 'var(--spacing-1)' }}>Good morning, {me.name}</h2>
        <p style={{ color: 'var(--text-muted)' }}>Here's what is happening in your sales pipeline today.</p>
      </header>

      {/* 2. Operational Layer: What Should I Do Today? */}
      {(followUpsDue > 0 || onboardingsAwaiting > 0 || generalActions > 0) && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-3)' }}>
          {followUpsDue > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', backgroundColor: 'var(--surface)', padding: 'var(--spacing-2) var(--spacing-3)', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <CalendarClock size={18} color="var(--warning)" />
              <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{followUpsDue} follow-up{followUpsDue > 1 ? 's' : ''} due</span>
            </div>
          )}
          {onboardingsAwaiting > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', backgroundColor: 'var(--surface)', padding: 'var(--spacing-2) var(--spacing-3)', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <Rocket size={18} color="var(--info)" />
              <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{onboardingsAwaiting} onboarding{onboardingsAwaiting > 1 ? 's' : ''} awaiting completion</span>
            </div>
          )}
          {generalActions > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', backgroundColor: 'var(--surface)', padding: 'var(--spacing-2) var(--spacing-3)', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <AlertCircle size={18} color="var(--error)" />
              <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{generalActions} business{generalActions > 1 ? 'es' : ''} requiring action</span>
            </div>
          )}
        </div>
      )}

      {/* KPI Row - Actionable */}
      <div className="kpi-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-3)' }}>
        <Link href="/dashboard/businesses" className="kpi-card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <Card style={{ padding: 'var(--spacing-3)', cursor: 'pointer', height: '100%' }}>
             <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '4px' }}>My Businesses</div>
             <div style={{ fontSize: '1.75rem', fontWeight: 700 }}>{myBusinesses.length}</div>
             <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>{activeBusinesses} active</div>
          </Card>
        </Link>
        <Link href="/dashboard/businesses?filter=pipeline" className="kpi-card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <Card style={{ padding: 'var(--spacing-3)', cursor: 'pointer', height: '100%' }}>
             <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '4px' }}>In Pipeline</div>
             <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--info)' }}>{registered}</div>
             <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>{pendingList.length} pending registration</div>
          </Card>
        </Link>
        <Link href="/dashboard/businesses?filter=activated" className="kpi-card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <Card style={{ padding: 'var(--spacing-3)', cursor: 'pointer', height: '100%' }}>
             <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Activated</div>
             <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--success)' }}>{activeBusinesses}</div>
             <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>{activeBusinesses} this month</div>
          </Card>
        </Link>
        <Link href="/dashboard/commissions" className="kpi-card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <Card style={{ padding: 'var(--spacing-3)', cursor: 'pointer', height: '100%' }}>
             <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Earned</div>
             <div style={{ fontSize: '1.75rem', fontWeight: 700 }}>₦{totalEarned.toLocaleString()}</div>
             <div style={{ fontSize: '0.75rem', color: 'var(--success)', marginTop: '4px', fontWeight: 600 }}>+₦{COMMISSION_RATES.salesRep.toLocaleString()} this month</div>
          </Card>
        </Link>
      </div>

      {/* 1. Structural Layout: 2fr Main Column, 1fr Secondary Column */}
      <div className="dashboard-layout">
        
        {/* Main Column */}
        <div className="dashboard-main">
          
          {/* Businesses Requiring Attention */}
          <Card style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: 'var(--spacing-3) var(--spacing-4)', borderBottom: '1px solid var(--border-color)' }}>
               <h3 style={{ fontSize: '1.125rem' }}>Businesses requiring attention</h3>
            </div>
            
            {requiringAttention.length === 0 ? (
               <div style={{ textAlign: 'center', padding: 'var(--spacing-6)', color: 'var(--text-muted)' }}>
                 <CheckCircle2 size={48} color="var(--success)" style={{ margin: '0 auto var(--spacing-3)' }} />
                 <p style={{ fontWeight: 600, fontSize: '1.125rem', marginBottom: 'var(--spacing-1)', color: 'var(--text-main)' }}>You're all caught up</p>
                 <p style={{ fontSize: '0.875rem' }}>No businesses currently require follow-up.</p>
               </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {requiringAttention.slice(0, 3).map(({business, actionObj}, idx) => (
                  <div key={business.id} className="mobile-card-row" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--spacing-3)', padding: 'var(--spacing-3) var(--spacing-4)', borderBottom: idx < Math.min(requiringAttention.length, 3) - 1 ? '1px solid var(--border-color)' : 'none' }}>
                    <div style={{ flex: 1, minWidth: '200px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: '4px' }}>
                        <span style={{ fontWeight: 600, fontSize: '1rem' }}>{business.name}</span>
                        <Badge variant={actionObj.priority === "Critical" ? "warning" : "neutral"}>{business.lifecycleStatus}</Badge>
                      </div>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                        <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>{actionObj.reason}</strong>
                        {actionObj.context && <span> — {actionObj.context}</span>}
                      </p>
                    </div>
                    <Link href={actionObj.destination} style={{ textDecoration: 'none' }}>
                      <Button size="sm" variant={actionObj.priority === "Critical" ? "primary" : "outline"} style={{ width: '100%', minWidth: '140px' }}>
                        {actionObj.actionLabel}
                      </Button>
                    </Link>
                  </div>
                ))}
                
                {requiringAttention.length > 3 && (
                  <div style={{ padding: 'var(--spacing-3)', textAlign: 'center', borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)' }}>
                    <Link href="/dashboard/businesses?filter=actionable" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      View all {requiringAttention.length} pending actions <ChevronRight size={16} />
                    </Link>
                  </div>
                )}
              </div>
            )}
          </Card>

          {/* Referral Pipeline Visualization */}
          <Card>
            <h3 style={{ fontSize: '1.125rem', marginBottom: 'var(--spacing-1)' }}>Acquisition Pipeline</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 'var(--spacing-4)' }}>Track your business conversion flow from referral to subscription.</p>
            
            {registered === 0 ? (
               <div style={{ textAlign: 'center', padding: 'var(--spacing-4)', color: 'var(--text-muted)' }}>
                 <p style={{ fontWeight: 600, color: 'var(--text-main)', marginBottom: '4px' }}>Your referral pipeline will appear here</p>
                 <p style={{ fontSize: '0.875rem' }}>Share your referral link to start acquiring businesses.</p>
               </div>
            ) : (
               <div className="pipeline-flow">
                 <div className="pipeline-stage">
                   <div className="pipeline-count">{referred}</div>
                   <div className="pipeline-label">Referred</div>
                 </div>
                 <ChevronRight className="pipeline-arrow" size={20} />
                 <div className="pipeline-stage">
                   <div className="pipeline-count">{registered}</div>
                   <div className="pipeline-label">Registered</div>
                 </div>
                 <ChevronRight className="pipeline-arrow" size={20} />
                 <div className="pipeline-stage">
                   <div className="pipeline-count">{onboardingCount}</div>
                   <div className="pipeline-label">Onboarding</div>
                 </div>
                 <ChevronRight className="pipeline-arrow" size={20} />
                 <div className="pipeline-stage">
                   <div className="pipeline-count" style={{ color: 'var(--success)' }}>{activated}</div>
                   <div className="pipeline-label">Activated</div>
                 </div>
                 <ChevronRight className="pipeline-arrow" size={20} />
                 <div className="pipeline-stage">
                   <div className="pipeline-count">{subscribed}</div>
                   <div className="pipeline-label">Subscribed</div>
                 </div>
               </div>
            )}
          </Card>

          {/* Recent Activity */}
          <Card>
            <h3 style={{ fontSize: '1.125rem', marginBottom: 'var(--spacing-4)' }}>Recent Activity</h3>
            {myBusinesses.length === 0 ? (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 'var(--spacing-4)' }}>
                No recent activity.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-3)' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--primary)', marginTop: '6px' }} />
                  <div>
                    <div style={{ fontSize: '0.875rem' }}><strong>Global Tech Ltd</strong> activated their POS system.</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>2 hours ago</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-3)' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--success)', marginTop: '6px' }} />
                  <div>
                    <div style={{ fontSize: '0.875rem' }}><strong>Apex Solutions</strong> completed their customer agreement.</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Yesterday</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-3)' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--warning)', marginTop: '6px' }} />
                  <div>
                    <div style={{ fontSize: '0.875rem' }}><strong>Metro Retail</strong> stalled on implementation plan.</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>2 days ago</div>
                  </div>
                </div>
              </div>
            )}
          </Card>

        </div>

        {/* Secondary Column */}
        <div className="dashboard-aside">
          
          {/* Target Progress Card */}
          <Card>
            <h3 style={{ fontSize: '1.125rem', marginBottom: 'var(--spacing-1)' }}>Performance</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 'var(--spacing-4)' }}>Monthly Activation Target</p>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--spacing-2)' }}>
              <div>
                <span style={{ fontSize: '1.75rem', fontWeight: 700 }}>{activeBusinesses}</span>
                <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}> / {target}</span>
              </div>
              <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary)' }}>{progressPercent}%</span>
            </div>
            
            <div style={{ height: '8px', backgroundColor: 'var(--border-color)', borderRadius: 'var(--radius-full)', overflow: 'hidden', marginBottom: 'var(--spacing-3)' }}>
              <div style={{ height: '100%', width: `${progressPercent}%`, backgroundColor: 'var(--primary)', borderRadius: 'var(--radius-full)', transition: 'width 0.5s ease-out' }} />
            </div>
            
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              {target - activeBusinesses > 0 
                ? <>{target - activeBusinesses} more activations to reach this month's target.</> 
                : <span style={{ color: 'var(--success)', fontWeight: 600 }}>Target reached! Excellent work.</span>}
            </p>
          </Card>

          {/* Acquire New Businesses (Referral Card) */}
          <Card style={{ backgroundColor: 'var(--primary)', color: 'white', position: 'relative', overflow: 'hidden' }}>
             {/* Decorative background element */}
             <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)' }} />
             
             <h3 style={{ fontSize: '1.125rem', marginBottom: 'var(--spacing-1)', color: 'white', position: 'relative', zIndex: 1 }}>Acquire new businesses</h3>
             <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.875rem', marginBottom: 'var(--spacing-4)', position: 'relative', zIndex: 1 }}>
               Share your referral link to invite businesses to OnBeeX.
             </p>
             
             <div style={{ backgroundColor: 'white', borderRadius: 'var(--radius-md)', padding: 'var(--spacing-3)', marginBottom: 'var(--spacing-3)', color: 'var(--text-main)', position: 'relative', zIndex: 1, boxShadow: 'var(--shadow-md)' }}>
                <p style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 'var(--spacing-1)' }}>Your Referral Link</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--spacing-2)' }}>
                  <span style={{ fontSize: '0.9375rem', fontFamily: 'monospace', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {referralLink}
                  </span>
                  <button onClick={handleCopy} aria-label="Copy referral link" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6px', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', borderRadius: 'var(--radius-sm)', transition: 'all 0.2s' }}>
                    {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
                  </button>
                </div>
             </div>
             
             <div style={{ display: 'flex', gap: 'var(--spacing-2)', position: 'relative', zIndex: 1 }}>
               <Button style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.2)', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px' }} onClick={() => alert('Native share dialog triggered')} aria-label="Share referral link">
                 <Share2 size={16} /> Share
               </Button>
               <Button style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.2)', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px' }} onClick={() => setShowQR(true)} aria-label="View QR code">
                 <QrCode size={16} /> QR Code
               </Button>
             </div>
          </Card>
          
        </div>
      </div>

      {/* Referral QR Dialog */}
      {showQR && (
        <div 
          role="dialog" 
          aria-modal="true"
          aria-labelledby="qr-dialog-title"
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} 
          onClick={() => setShowQR(false)}
        >
           <div 
             style={{ backgroundColor: 'white', padding: 'var(--spacing-5)', borderRadius: 'var(--radius-lg)', maxWidth: '360px', width: '90%', textAlign: 'center', boxShadow: 'var(--shadow-lg)' }} 
             onClick={e => e.stopPropagation()}
           >
              <h2 id="qr-dialog-title" style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-1)' }}>Your OnBeeX referral QR</h2>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 'var(--spacing-4)' }}>Scan this code to open your referral registration page.</p>
              
              <div style={{ width: '220px', height: '220px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', margin: '0 auto var(--spacing-4)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 'var(--radius-md)' }}>
                 <QrCode size={140} color="var(--primary)" />
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-4)' }}>
                 <Button onClick={handleDownloadQR} style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                    {qrDownloaded ? <><CheckCircle2 size={18} /> QR Code Downloaded</> : <><Download size={18} /> Download QR</>}
                 </Button>
                 <Button variant="outline" onClick={handleCopy} style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                    {copied ? <><CheckCircle2 size={18} /> Referral Link Copied</> : <><Copy size={18} /> Copy Referral Link</>}
                 </Button>
              </div>
              
              <Button variant="ghost" onClick={() => setShowQR(false)} style={{ width: '100%', color: 'var(--text-muted)' }}>Close</Button>
           </div>
        </div>
      )}
      
      {/* Styles for structural layout and mobile cards */}
      <style dangerouslySetInnerHTML={{__html: `
        .kpi-card .Card {
           transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .kpi-card:hover .Card, .kpi-card:focus-visible .Card {
           transform: translateY(-2px);
           box-shadow: var(--shadow-md);
           border-color: rgba(0, 101, 87, 0.3);
        }
        
        /* 1. Structural Layout Architecture */
        .dashboard-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--spacing-4);
          align-items: start;
        }
        
        .dashboard-main {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-4);
        }
        
        .dashboard-aside {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-4);
        }
        
        /* Pipeline Visualization */
        .pipeline-flow {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--spacing-2) 0;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .pipeline-flow::-webkit-scrollbar { display: none; }
        
        .pipeline-stage {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          min-width: 60px;
        }
        
        .pipeline-count {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-main);
        }
        
        .pipeline-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 600;
        }
        
        .pipeline-arrow {
          color: var(--border-color);
          flex-shrink: 0;
        }
        
        /* Mobile Card Transformations & Breakpoints */
        @media (min-width: 768px) {
          .dashboard-layout {
            grid-template-columns: minmax(0, 2fr) minmax(280px, 1fr);
          }
        }
        
        @media (max-width: 600px) {
          .mobile-card-row {
            flex-direction: column;
            align-items: stretch !important;
          }
          .mobile-card-row > div {
            margin-bottom: var(--spacing-2);
          }
        }
      `}} />
    </div>
  );
}
