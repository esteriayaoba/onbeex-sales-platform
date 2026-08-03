import { Search, Plus, Filter, MoreVertical, User } from 'lucide-react';

export default function CustomersPage() {
  const customers = [
    { id: '1', name: 'John Doe', business: 'Apex Solutions', status: 'Active', phone: '+1 234 567 8900' },
    { id: '2', name: 'Jane Smith', business: 'Metro Retail', status: 'Pending', phone: '+1 987 654 3210' },
    { id: '3', name: 'Michael Johnson', business: 'Zenith Corp', status: 'Inactive', phone: '+1 555 123 4567' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-4)' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Customers</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage customer profiles and contacts.</p>
        </div>
        <button style={{ 
          backgroundColor: 'var(--primary)', 
          color: 'white', 
          padding: 'var(--spacing-2) var(--spacing-3)', 
          borderRadius: 'var(--radius-sm)',
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--spacing-1)'
        }}>
          <Plus size={18} />
          <span>Add Customer</span>
        </button>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-3)' }}>
          <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', padding: 'var(--spacing-1) var(--spacing-2)', width: '300px' }}>
              <Search size={16} color="var(--text-muted)" />
              <input type="text" placeholder="Search customers..." style={{ border: 'none', background: 'none', outline: 'none', width: '100%', marginLeft: 'var(--spacing-1)' }} />
            </div>
            <button style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-1)', padding: 'var(--spacing-1) var(--spacing-3)', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-main)', fontWeight: 500 }}>
               <Filter size={16} /> Filter
            </button>
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              <th style={{ padding: 'var(--spacing-2)' }}>Name</th>
              <th style={{ padding: 'var(--spacing-2)' }}>Business</th>
              <th style={{ padding: 'var(--spacing-2)' }}>Status</th>
              <th style={{ padding: 'var(--spacing-2)' }}>Phone</th>
              <th style={{ padding: 'var(--spacing-2)' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: 'var(--spacing-2)' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}>
                      <div style={{ padding: 'var(--spacing-1)', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--radius-full)' }}>
                         <User size={16} color="var(--text-muted)" />
                      </div>
                      <span style={{ fontWeight: 500 }}>{c.name}</span>
                   </div>
                </td>
                <td style={{ padding: 'var(--spacing-2)', color: 'var(--text-muted)' }}>{c.business}</td>
                <td style={{ padding: 'var(--spacing-2)' }}>
                  <span style={{ 
                    padding: '2px 8px', 
                    borderRadius: 'var(--radius-full)', 
                    fontSize: '0.75rem', 
                    fontWeight: 500,
                    backgroundColor: c.status === 'Active' ? 'var(--success-bg)' : c.status === 'Pending' ? 'var(--info-bg)' : 'var(--error-bg)',
                    color: c.status === 'Active' ? 'var(--success)' : c.status === 'Pending' ? 'var(--info)' : 'var(--error)'
                  }}>
                    {c.status}
                  </span>
                </td>
                <td style={{ padding: 'var(--spacing-2)', color: 'var(--text-muted)' }}>{c.phone}</td>
                <td style={{ padding: 'var(--spacing-2)' }}>
                  <button style={{ color: 'var(--text-muted)' }}><MoreVertical size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
