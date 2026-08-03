export default function SettingsPage() {
  return (
    <div>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 'var(--spacing-4)' }}>Settings</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: 'var(--spacing-4)' }}>
         <div className="card" style={{ padding: 0 }}>
            <div style={{ padding: 'var(--spacing-3)', borderBottom: '1px solid var(--border-color)', fontWeight: 600, backgroundColor: 'var(--bg-color)', borderTopLeftRadius: 'var(--radius)', borderTopRightRadius: 'var(--radius)' }}>
              Profile
            </div>
            <div style={{ padding: 'var(--spacing-3)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
              Preferences
            </div>
            <div style={{ padding: 'var(--spacing-3)', color: 'var(--text-muted)' }}>
              Notifications
            </div>
         </div>
         
         <div className="card">
            <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: 'var(--spacing-3)' }}>Personal Information</h2>
            <form style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-3)' }}>
                  <div>
                     <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: 'var(--spacing-1)' }}>First Name</label>
                     <input type="text" defaultValue="Esther" style={{ width: '100%', padding: 'var(--spacing-2)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none' }} />
                  </div>
                  <div>
                     <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: 'var(--spacing-1)' }}>Last Name</label>
                     <input type="text" defaultValue="Howard" style={{ width: '100%', padding: 'var(--spacing-2)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none' }} />
                  </div>
               </div>
               <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: 'var(--spacing-1)' }}>Email Address</label>
                  <input type="email" defaultValue="esther.howard@onbeex.com" style={{ width: '100%', padding: 'var(--spacing-2)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none' }} />
               </div>
               <div style={{ marginTop: 'var(--spacing-2)' }}>
                 <button type="button" style={{ backgroundColor: 'var(--primary)', color: 'white', padding: 'var(--spacing-2) var(--spacing-4)', borderRadius: 'var(--radius-sm)', fontWeight: 500 }}>
                   Save Changes
                 </button>
               </div>
            </form>
         </div>
      </div>
    </div>
  );
}
