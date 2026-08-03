import Link from 'next/link';

export default function ForgotPasswordPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-color)' }}>
      <div className="card" style={{ width: '100%', maxWidth: 400, padding: 'var(--spacing-5)' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-4)' }}>
           <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Reset Password</h1>
           <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Enter your email to receive a reset link</p>
        </div>

        <form style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
           <div>
             <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: 'var(--spacing-1)' }}>Email</label>
             <input type="email" placeholder="name@onbeex.com" style={{ 
               width: '100%', 
               padding: 'var(--spacing-2)', 
               borderRadius: 'var(--radius-sm)', 
               border: '1px solid var(--border-color)',
               outline: 'none'
             }} />
           </div>
           
           <Link href="/login" style={{ 
              backgroundColor: 'var(--primary)', 
              color: 'white', 
              textAlign: 'center',
              padding: 'var(--spacing-2)',
              borderRadius: 'var(--radius-sm)',
              fontWeight: 500,
              marginTop: 'var(--spacing-2)'
           }}>
             Send Reset Link
           </Link>
           <Link href="/login" style={{ 
              textAlign: 'center',
              fontSize: '0.875rem',
              color: 'var(--text-muted)',
              marginTop: 'var(--spacing-1)'
           }}>
             Back to login
           </Link>
        </form>
      </div>
    </div>
  );
}
