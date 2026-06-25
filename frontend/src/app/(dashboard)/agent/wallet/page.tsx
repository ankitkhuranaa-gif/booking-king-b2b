'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/shared/dashboard-layout';
import { StatCard } from '@/components/dashboard/stat-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';

const transactions = [
  { id: 'TXN001', type: 'credit', amount: 50000, date: '2024-01-15', desc: 'Wallet Recharge' },
  { id: 'TXN002', type: 'debit', amount: 12500, date: '2024-01-16', desc: 'Booking BK101' },
  { id: 'TXN003', type: 'debit', amount: 8900, date: '2024-01-17', desc: 'Booking BK102' },
  { id: 'TXN004', type: 'credit', amount: 100000, date: '2024-01-18', desc: 'Wallet Recharge' },
];

const quickAmounts = [5000, 10000, 25000, 50000, 100000];

export default function WalletPage() {
  const [amount, setAmount] = useState('');

  return (
    <DashboardLayout role="agent">
      <h1 className="text-2xl font-bold mb-6">Wallet</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatCard title="Available Balance" value={formatCurrency(125000)} />
        <StatCard title="Credit Limit" value={formatCurrency(500000)} />
        <StatCard title="Used Credit" value={formatCurrency(375000)} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Recharge Wallet</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {quickAmounts.map((a) => (
                <Button key={a} variant="outline" size="sm" onClick={() => setAmount(String(a))}>
                  {formatCurrency(a)}
                </Button>
              ))}
            </div>
            <Input placeholder="Enter amount" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
            <div className="space-y-2">
              <p className="text-sm font-medium">Payment Method</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Bank Transfer</Button>
                <Button variant="outline" size="sm">UPI</Button>
                <Button variant="outline" size="sm">Card</Button>
              </div>
            </div>
            <Button className="w-full">Proceed to Pay</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Transaction History</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {transactions.map((t) => (
              <div key={t.id} className="flex justify-between items-center border-b pb-2">
                <div>
                  <p className="font-medium text-sm">{t.desc}</p>
                  <p className="text-xs text-gray-500">{t.date}</p>
                </div>
                <span className={`font-semibold ${t.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
                  {t.type === 'credit' ? '+' : '-'}{formatCurrency(t.amount)}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
