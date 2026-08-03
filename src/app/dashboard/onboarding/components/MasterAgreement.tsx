import { Button } from "@/components/ui/Button";

export default function MasterAgreement({ onNext, onPrev }: { onNext: () => void, onPrev: () => void }) {
  return (
    <div>
      <h3 style={{ marginBottom: 'var(--spacing-3)' }}>Master Customer Agreement</h3>
      <div style={{ height: '300px', overflowY: 'auto', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', padding: 'var(--spacing-3)', fontSize: '0.875rem', marginBottom: 'var(--spacing-3)', backgroundColor: 'var(--bg-color)' }}>
         <h4>1.0 Agreement</h4>
         <p>This Master Customer Agreement ("Agreement") governs the relationship between Onbeex and the Customer regarding the use of the Onbeex platform and any related products or services provided by Onbeex...</p>
         <br/>
         <h4>2.0 Definitions</h4>
         <p>For this Agreement, the following terms shall have the meanings set out below...</p>
         <br/>
         <h4>3.0 Purpose of the Services</h4>
         <p>Onbeex exists to help businesses organize their operations, improve visibility into their activities, and make better business decisions through accurate information and effective business management tools...</p>
      </div>
      
      <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', fontSize: '0.875rem', fontWeight: 500, marginBottom: 'var(--spacing-4)' }}>
         <input type="checkbox" />
         I confirm the Customer has received access to or a copy of the Master Customer Agreement and agrees to the terms.
      </label>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--spacing-4)', paddingTop: 'var(--spacing-3)', borderTop: '1px solid var(--border-color)' }}>
        <Button variant="outline" onClick={onPrev}>Back</Button>
        <Button onClick={onNext}>Continue to Implementation Plan</Button>
      </div>
    </div>
  );
}
