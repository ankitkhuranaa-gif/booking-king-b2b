'use client';

import { DashboardLayout } from '@/components/shared/dashboard-layout';
import { StatCard } from '@/components/dashboard/stat-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';
import Link from 'next/link';

const stats = [
  { title: 'Wallet Balance', value: formatCurrency(125000) },
  { title: 'Credit Limit', value: formatCurrency(500000) },
  { title: 'Active Bookings', value: '12' },
];

const quickActions = [
  { label: 'Search Hotels', href: '/agent/search' },
  { label: 'My Bookings', href: '/agent/bookings' },
  { label: 'Recharge Wallet', href: '/agent/wallet' },
  { label: 'My Profile', href: '/agent/profile' },
];

const recentBookings = [
  { id: 'BK101', hotel: 'Grand Palace', guest: 'John Doe', checkIn: '2024-01-20', status: 'confirmed' },
  { id: 'BK102', hotel: 'Sea View Resort', guest: 'Jane Smith', checkIn: '2024-01-22', status: 'pending' },
  { id: 'BK103', hotel: 'Hill Top Inn', guest: 'Mike Johnson', checkIn: '2024-01-25', status: 'confirmed' },
];

export default function AgentDashboard() {
  return (
    <DashboardLayout role="agent">
      <h1 className="text-2xl font-bold mb-6">Agent Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {stats.map((s) => <StatCard key={s.title} title={s.title} value={s.value} />)}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {quickActions.map((a) => (
          <Link key={a.label} href={a.href}>
            <Button variant="outline" className="w-full h-16">{a.label}</Button>
          </Link>
        ))}
      </div>
      <Card>
        <CardHeader><CardTitle>Recent Bookings</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentBookings.map((b) => (
              <div key={b.id} className="flex justify-between items-center border-b pb-2">
                <div>
                  <p className="font-medium">{b.hotel}</p>
                  <p className="text-xs text-gray-500">{b.guest} | Check-in: {b.checkIn}</p>
                </div>
                <Badge variant={b.status === 'confirmed' ? 'default' : 'secondary'}>{b.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
