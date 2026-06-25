'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/shared/dashboard-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';

const contracts = [
  { id: 'C001', roomType: 'Deluxe', meal: 'CP', validFrom: '2024-01-01', validTo: '2024-06-30', rate: 3500, status: 'active' },
  { id: 'C002', roomType: 'Suite', meal: 'MAP', validFrom: '2024-02-01', validTo: '2024-12-31', rate: 7000, status: 'active' },
  { id: 'C003', roomType: 'Standard', meal: 'EP', validFrom: '2023-06-01', validTo: '2023-12-31', rate: 2000, status: 'expired' },
];

export default function ContractsPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <DashboardLayout role="hotelier">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Contract Management</h1>
        <Button onClick={() => setShowForm(!showForm)}>{showForm ? 'Cancel' : 'New Contract'}</Button>
      </div>

      {showForm && (
        <Card className="mb-6">
          <CardHeader><CardTitle>Create Contract</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select className="border rounded-md px-3 py-2 text-sm">
                <option>Deluxe</option><option>Super Deluxe</option><option>Suite</option><option>Standard</option>
              </select>
              <select className="border rounded-md px-3 py-2 text-sm">
                <option>EP</option><option>CP</option><option>MAP</option><option>AP</option>
              </select>
              <Input type="date" placeholder="Valid From" />
              <Input type="date" placeholder="Valid To" />
              <Input type="number" placeholder="FIT Rate (per night)" />
              <select className="border rounded-md px-3 py-2 text-sm">
                <option>24hr Cancellation</option><option>48hr Cancellation</option><option>Non-refundable</option>
              </select>
            </div>
            <Button>Save Contract</Button>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader><CardTitle>Existing Contracts</CardTitle></CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-2">Room Type</th><th>Meal</th><th>Period</th><th>Rate</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {contracts.map((c) => (
                <tr key={c.id} className="border-b">
                  <td className="py-2">{c.roomType}</td>
                  <td>{c.meal}</td>
                  <td>{c.validFrom} - {c.validTo}</td>
                  <td>{formatCurrency(c.rate)}</td>
                  <td><Badge variant={c.status === 'active' ? 'default' : 'secondary'}>{c.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
