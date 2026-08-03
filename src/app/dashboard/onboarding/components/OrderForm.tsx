import { Button } from "@/components/ui/Button";

export default function OrderForm({ onNext }: { onNext: () => void }) {
  return (
    <div>
      <h3 style={{ marginBottom: 'var(--spacing-3)' }}>1. Customer Information</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-3)', marginBottom: 'var(--spacing-4)' }}>
         <label style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)', fontSize: '0.875rem', fontWeight: 500 }}>
            Business Name
            <input type="text" style={{ padding: 'var(--spacing-2)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }} />
         </label>
         <label style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)', fontSize: '0.875rem', fontWeight: 500 }}>
            Business Registration Number
            <input type="text" style={{ padding: 'var(--spacing-2)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }} />
         </label>
         <label style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)', fontSize: '0.875rem', fontWeight: 500 }}>
            Business Type
            <select style={{ padding: 'var(--spacing-2)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
               <option>Sole Proprietorship</option>
               <option>Partnership</option>
               <option>Limited Liability Company</option>
            </select>
         </label>
      </div>

      <h3 style={{ marginBottom: 'var(--spacing-3)' }}>3. Subscription Details</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-3)', marginBottom: 'var(--spacing-4)' }}>
         <label style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)', fontSize: '0.875rem', fontWeight: 500 }}>
            Subscription Plan
            <select style={{ padding: 'var(--spacing-2)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
               <option>Starter</option>
               <option>Standard</option>
               <option>Professional</option>
               <option>Enterprise</option>
            </select>
         </label>
         <label style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)', fontSize: '0.875rem', fontWeight: 500 }}>
            Billing Frequency
            <select style={{ padding: 'var(--spacing-2)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
               <option>Monthly</option>
               <option>Annual</option>
            </select>
         </label>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--spacing-4)', paddingTop: 'var(--spacing-3)', borderTop: '1px solid var(--border-color)' }}>
        <Button onClick={onNext}>Continue to Master Agreement</Button>
      </div>
    </div>
  );
}
