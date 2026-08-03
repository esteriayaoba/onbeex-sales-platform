import { Button } from "@/components/ui/Button";

export default function ImplementationPlan({ onSubmit, onPrev }: { onSubmit: () => void, onPrev: () => void }) {
  return (
    <div>
      <h3 style={{ marginBottom: 'var(--spacing-2)' }}>Customer Implementation Plan</h3>
      <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 'var(--spacing-4)' }}>
         Provides a standardized framework for introducing the Onbeex platform into a Customer's business.
      </p>

      <h4 style={{ marginBottom: 'var(--spacing-2)' }}>3. Implementation Classification</h4>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-4)' }}>
         <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', fontSize: '0.875rem' }}>
            <input type="radio" name="complexity" /> Basic (Small operation, limited products, one location)
         </label>
         <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', fontSize: '0.875rem' }}>
            <input type="radio" name="complexity" /> Standard (Established business, moderate product records)
         </label>
         <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', fontSize: '0.875rem' }}>
            <input type="radio" name="complexity" /> Advanced (Large product catalogue, multiple branches)
         </label>
      </div>

      <h4 style={{ marginBottom: 'var(--spacing-2)' }}>5. Phase One — Business Discovery</h4>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)', fontSize: '0.875rem', fontWeight: 500, marginBottom: 'var(--spacing-3)' }}>
         Current Record-Keeping System
         <select style={{ padding: 'var(--spacing-2)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
            <option>Paper notebooks</option>
            <option>Spreadsheets</option>
            <option>Point-of-sale system</option>
         </select>
      </label>
      
      <h4 style={{ marginBottom: 'var(--spacing-2)' }}>17. Go-Live Readiness Review</h4>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-4)' }}>
         <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', fontSize: '0.875rem' }}>
            <input type="checkbox" /> Order Form signed
         </label>
         <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', fontSize: '0.875rem' }}>
            <input type="checkbox" /> Business profile complete
         </label>
         <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', fontSize: '0.875rem' }}>
            <input type="checkbox" /> Products and services verified
         </label>
         <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', fontSize: '0.875rem' }}>
            <input type="checkbox" /> Users created
         </label>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--spacing-4)', paddingTop: 'var(--spacing-3)', borderTop: '1px solid var(--border-color)' }}>
        <Button variant="outline" onClick={onPrev}>Back</Button>
        <Button onClick={onSubmit} variant="primary">Submit Implementation Plan</Button>
      </div>
    </div>
  );
}
