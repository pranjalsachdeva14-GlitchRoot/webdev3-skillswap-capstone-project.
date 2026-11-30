import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import api from '../../services/api';

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/users', { params: search ? { search } : {} });
      setUsers(res.data.users || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [search]);

  const toggleStatus = async (u) => {
    await api.put(`/admin/users/${u._id}/status`, { isActive: !u.isActive });
    setUsers((prev) => prev.map((item) => (item._id === u._id ? { ...item, isActive: !item.isActive } : item)));
  };

  return (
    <DashboardLayout title="Manage Users" subtitle="Search, suspend, or reactivate user accounts.">
      <div className="mb-5 relative max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users by name or email..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
        />
      </div>

      {loading ? (
        <LoadingSpinner message="Loading users..." />
      ) : (
        <div
          className="rounded-2xl border overflow-x-auto shadow-sm"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-xs uppercase" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b last:border-b-0" style={{ borderColor: 'var(--border)' }}>
                  <td className="p-4 font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {u.fullName}
                  </td>
                  <td className="p-4" style={{ color: 'var(--text-secondary)' }}>
                    {u.email}
                  </td>
                  <td className="p-4 capitalize" style={{ color: 'var(--text-secondary)' }}>
                    {u.role}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        u.isActive ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-rose-500/10 text-rose-500'
                      }`}
                    >
                      {u.isActive ? 'Active' : 'Suspended'}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => toggleStatus(u)}
                      className="px-3 py-1.5 rounded-lg border text-xs font-semibold hover:border-[#0D9488] cursor-pointer"
                      style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                    >
                      {u.isActive ? 'Suspend' : 'Reactivate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}
