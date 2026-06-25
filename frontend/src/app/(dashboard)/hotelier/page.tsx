'use client';

import { DashboardLayout } from '@/components/shared/dashboard-layout';
import { StatCard } from '@/components/dashboard/stat-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import Link from 'next/link';

const stats = [
  { title: "Today's Bookings", value: '8' },
  { title: 'Occupancy', value: '72%' },
  { title: 'Revenue (Month)', value: formatCurrency(890000) },
];

const quickActions = [
  { label: 'Manage Rooms', href: '/hotelier/rooms' },
  { label: 'Contracts', href: '/hotelier/contracts' },
  { label: 'Bookings', href: '/hotelier/bookings' },
  { label: 'Profile', href: '/hotelier/profile' },
];

const roomInventory = [
  { type: 'Deluxe', total: 40, occupied: 30 },
  { type: 'Super Deluxe', total: 20, occupied: 16 },
  { type: 'Suite', total: 10, occupied: 7 },
  { type: 'Standard', total: 50, occupied: 35 },
];

export default function HotelierDashboard() {
  return (
    <DashboardLayout role="hotelier">
      <h1 className="text-2xl font-bold mb-6">Hotelier Dashboard</h1>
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
        <CardHeader><CardTitle>Room Inventory</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {roomInventory.map((r) => (
            <div key={r.type}>
              <div className="flex justify-between text-sm mb-1">
                <span>{r.type}</span>
                <span>{r.occupied}/{r.total}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${(r.occupied / r.total) * 100}%` }} />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
