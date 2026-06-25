'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/shared/dashboard-layout';
import { StatCard } from '@/components/dashboard/stat-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const agents = [
  { id: 1, company: 'Travel Corp', contact: 'Raj Kumar', email: 'raj@travelcorp.com', status: 'active', date: '2024-01-05' },
  { id: 2, company: 'Sky Tours', contact: 'Priya Shah', email: 'priya@skytours.com', status: 'pending', date: '2024-01-14' },
  { id: 3, company: 'Holiday Makers', contact: 'Amit Patel', email: 'amit@hm.com', status: 'active', date: '2023-12-20' },
  { id: 4, company: 'Globe Trotters', contact: 'Neha Singh', email: 'neha@globe.com', status: 'rejected', date: '2024-01-10' },
];

export default function AdminAgentsPage() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = agents.filter((a) => {
    const matchStatus = filter === 'all' || a.status === filter;
    const matchSearch = a.company.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <DashboardLayout role="admin">
      <h1 className="text-2xl font-bold mb-6">Agent Management</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Agents" value="1,245" />
        <StatCard title="Active" value="1,180" />
        <StatCard title="Pending" value="47" />
        <StatCard title="Rejected" value="18" />
      </div>
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row gap-4 justify-between">
            <Input placeholder="Search agents..." value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-xs" />
            <div className="flex gap-2">
              {['all', 'active', 'pending', 'rejected'].map((s) => (
                <Button key={s} variant={filter === s ? 'default' : 'outline'} size="sm" onClick={() => setFilter(s)}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-2">Company</th><th>Contact</th><th>Email</th><th>Date</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr key={a.id} className="border-b">
                  <td className="py-2 font-medium">{a.company}</td>
                  <td>{a.contact}</td><td>{a.email}</td><td>{a.date}</td>
                  <td><Badge variant={a.status === 'active' ? 'default' : 'secondary'}>{a.status}</Badge></td>
                  <td>
                    {a.status === 'pending' && (
                      <div className="flex gap-1">
                        <Button size="sm" variant="default">Approve</Button>
                        <Button size="sm" variant="outline">Reject</Button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
