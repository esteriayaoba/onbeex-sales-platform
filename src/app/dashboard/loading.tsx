import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', gap: 'var(--spacing-3)' }}>
       <Loader2 size={48} color="var(--primary)" className="animate-spin" />
       <p style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Loading OnBeeX Workspace...</p>
       <style dangerouslySetInnerHTML={{__html: `
         @keyframes spin { 100% { transform: rotate(360deg); } }
         .animate-spin { animation: spin 1s linear infinite; }
       `}} />
    </div>
  );
}
