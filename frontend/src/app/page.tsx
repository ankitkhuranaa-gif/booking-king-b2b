'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  const stats = [
    { label: 'Hotels Listed', value: '500+' },
    { label: 'Travel Agents', value: '1,200+' },
    { label: 'Bookings Processed', value: '50,000+' },
    { label: 'Cities Covered', value: '120+' },
  ];

  const features = [
    { title: 'Contract Management', desc: 'Manage hotel contracts with dynamic pricing and availability.' },
    { title: 'Wallet System', desc: 'Prepaid wallet with credit limits for seamless transactions.' },
    { title: 'Real-time Availability', desc: 'Instant room availability checks across all partner hotels.' },
    { title: 'Voucher Generation', desc: 'Auto-generated vouchers with QR codes for check-in.' },
    { title: 'Multi-role Access', desc: 'Separate dashboards for admins, agents, and hoteliers.' },
    { title: 'Reports & Analytics', desc: 'Comprehensive reporting for business insights.' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Booking King</h1>
        <Link href="/login"><Button variant="outline">Login</Button></Link>
      </header>

      <section className="py-20 text-center px-4">
        <h2 className="text-4xl font-bold mb-4">Booking King - B2B Hotel Manager</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          The complete B2B hotel booking platform connecting travel agents with hoteliers.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/register/agent"><Button size="lg">Register as Agent</Button></Link>
          <Link href="/register/hotelier"><Button size="lg" variant="outline">Register as Hotelier</Button></Link>
        </div>
      </section>

      <section className="py-16 bg-gray-50 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold text-blue-600">{s.value}</div>
              <div className="text-sm text-gray-600 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t py-8 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Booking King. All rights reserved.
      </footer>
    </div>
  );
}
