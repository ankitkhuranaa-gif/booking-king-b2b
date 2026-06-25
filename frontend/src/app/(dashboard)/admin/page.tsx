'use client';

import { DashboardLayout } from '@/components/shared/dashboard-layout';
import { StatCard } from '@/components/dashboard/stat-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';

const stats = [
  { title: 'Total Agents', value: '1,245' },
  { title: 'Hotels', value: '342' },
  { title: 'Bookings', value: '8,920' },
  { title: 'Revenue', value: formatCurrency(4520000) },
  { title: 'Pending Approvals', value: '18' },
  { title: "Today's Check-ins/outs", value: '45 / 32' },
];

const recentBookings = [
  { id: 'BK001', agent: 'Travel Corp', hotel: 'Grand Palace', amount: 12500, status: 'confirmed' },
  { id: 'BK002', agent: 'Sky Tours', hotel: 'Ocean View', amount: 8900, status: 'pending' },
  { id: 'BK003', agent: 'Holiday Inn Agency', hotel: 'Mountain Resort', amount: 15600, status: 'confirmed' },
];

const pendingApprovals = [
  { name: 'ABC Travels', type: 'Agent', date: '2024-01-15' },
  { name: 'Sunrise Hotel', type: 'Hotelier', date: '2024-01-14' },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout role="admin">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {stats.map((s) => <StatCard key={s.title} title={s.title} value={s.value} />)}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Recent Bookings</CardTitle></CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <thead><tr className="text-left text-gray-500"><th>ID</th><th>Agent</th><th>Hotel</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                {recentBookings.map((b) => (
                  <tr key={b.id} className="border-t">
                    <td className="py-2">{b.id}</td><td>{b.agent}</td><td>{b.hotel}</td>
                    <td>{formatCurrency(b.amount)}</td>
                    <td><Badge variant={b.status === 'confirmed' ? 'default' : 'secondary'}>{b.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Pending Approvals</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {pendingApprovals.map((a) => (
              <div key={a.name} className="flex justify-between items-center border-b pb-2">
                <div><p className="font-medium">{a.name}</p><p className="text-xs text-gray-500">{a.type} - {a.date}</p></div>
                <Badge variant="secondary">Pending</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
