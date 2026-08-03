"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { MapPin, Clock, Calendar as CalendarIcon, CheckCircle2 } from "lucide-react";

export default function VisitsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
           <h2>Field Visits</h2>
           <p style={{ color: 'var(--text-muted)' }}>Manage your daily check-ins and follow-ups.</p>
        </div>
        <Button>Log New Visit</Button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-3)' }}>
         <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-2)' }}>
               <Badge variant="warning">Scheduled</Badge>
               <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12}/> 10:00 AM</div>
            </div>
            <h3 style={{ marginBottom: 'var(--spacing-1)' }}>Metro Retail</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 'var(--spacing-3)' }}>Follow up on onboarding documents</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.875rem', marginBottom: 'var(--spacing-3)' }}>
               <MapPin size={14} color="var(--primary)" /> 12 Allen Avenue, Ikeja
            </div>
            <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
               <Button fullWidth>Check In</Button>
               <Button variant="outline" fullWidth>Reschedule</Button>
            </div>
         </Card>

         <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-2)' }}>
               <Badge variant="warning">Scheduled</Badge>
               <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12}/> 2:00 PM</div>
            </div>
            <h3 style={{ marginBottom: 'var(--spacing-1)' }}>Zenith Corp</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 'var(--spacing-3)' }}>Activation check-in & device setup</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.875rem', marginBottom: 'var(--spacing-3)' }}>
               <MapPin size={14} color="var(--primary)" /> 45 Marina, Lagos Island
            </div>
            <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
               <Button fullWidth>Check In</Button>
               <Button variant="outline" fullWidth>Reschedule</Button>
            </div>
         </Card>

         <Card style={{ opacity: 0.7 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-2)' }}>
               <Badge variant="success">Completed</Badge>
               <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={12}/> Yesterday</div>
            </div>
            <h3 style={{ marginBottom: 'var(--spacing-1)' }}>Apex Solutions</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 'var(--spacing-3)' }}>Initial Pitch Meeting</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.875rem', marginBottom: 'var(--spacing-3)' }}>
               <MapPin size={14} color="var(--primary)" /> VI, Lagos
            </div>
            <Button variant="secondary" fullWidth>View Notes</Button>
         </Card>
      </div>
    </div>
  );
}
