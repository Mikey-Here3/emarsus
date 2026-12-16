'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  role: 'STUDENT' | 'LANDLORD' | 'MODERATOR' | 'SUPPORT' | 'SUPER_ADMIN';
  status: 'ACTIVE' | 'SUSPENDED';
  joined: string;
}

const INITIAL_USERS: AdminUserRow[] = [
  { id: 'USR-101', name: 'Anna Kowalska', email: 'student@demo.kwartier.eu', role: 'STUDENT', status: 'ACTIVE', joined: '2026-09-01' },
  { id: 'USR-102', name: 'Marek Zieliński', email: 'landlord@demo.kwartier.eu', role: 'LANDLORD', status: 'ACTIVE', joined: '2026-08-22' },
  { id: 'USR-103', name: 'Kwartier Operations Admin', email: 'admin@demo.kwartier.eu', role: 'SUPER_ADMIN', status: 'ACTIVE', joined: '2026-08-01' },
  { id: 'USR-104', name: 'Lucas Meyer', email: 'lucas.meyer@student.example', role: 'STUDENT', status: 'ACTIVE', joined: '2026-09-08' },
  { id: 'USR-105', name: 'Katarzyna Wiśniewska', email: 'katarzyna.host@example.pl', role: 'LANDLORD', status: 'ACTIVE', joined: '2026-08-29' },
  { id: 'USR-106', name: 'Piotr Kamiński', email: 'moderator@kwartier.eu', role: 'MODERATOR', status: 'ACTIVE', joined: '2026-08-15' },
];

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUserRow[]>(INITIAL_USERS);
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter((u) => {
      if (roleFilter !== 'ALL' && u.role !== roleFilter) return false;
      if (q && !`${u.name} ${u.email} ${u.id}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [users, query, roleFilter]);

  function toggleStatus(id: string) {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: u.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE' } : u,
      ),
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-[28px] font-semibold text-on-surface">
          User Management ({users.length})
        </h1>
        <p className="mt-1 text-[14px] text-secondary">
          Inspect registered students, verified landlords, and internal staff accounts. Public sign-up can never self-assign staff roles.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, email, or ID..."
            className="h-10 w-full rounded-xl border border-outline bg-neutral pl-10 pr-3 text-[13px]"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="h-10 rounded-xl border border-outline bg-neutral px-3.5 text-[13px]"
        >
          <option value="ALL">All Roles</option>
          <option value="STUDENT">Student</option>
          <option value="LANDLORD">Landlord</option>
          <option value="MODERATOR">Moderator</option>
          <option value="SUPER_ADMIN">Super Admin</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-outline bg-neutral">
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-outline bg-canvas text-[11px] uppercase tracking-wider text-muted">
            <tr>
              <th className="px-5 py-3.5">User</th>
              <th className="px-5 py-3.5">Role</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Joined</th>
              <th className="px-5 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {visible.map((u) => (
              <tr key={u.id}>
                <td className="px-5 py-3.5">
                  <p className="font-semibold text-on-surface">{u.name}</p>
                  <p className="text-[12px] text-muted">{u.email}</p>
                </td>
                <td className="px-5 py-3.5">
                  <Badge variant="info">{u.role}</Badge>
                </td>
                <td className="px-5 py-3.5">
                  <Badge variant={u.status === 'ACTIVE' ? 'success' : 'danger'}>{u.status}</Badge>
                </td>
                <td className="px-5 py-3.5 font-mono text-[12px] text-muted">{u.joined}</td>
                <td className="px-5 py-3.5 text-right">
                  {u.role !== 'SUPER_ADMIN' ? (
                    <button
                      type="button"
                      onClick={() => toggleStatus(u.id)}
                      className="rounded-full border border-outline px-3 py-1 text-[12px] font-medium text-on-surface hover:bg-surface cursor-pointer"
                    >
                      {u.status === 'ACTIVE' ? 'Suspend' : 'Reactivate'}
                    </button>
                  ) : (
                    <span className="text-[11px] text-muted">Protected</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
