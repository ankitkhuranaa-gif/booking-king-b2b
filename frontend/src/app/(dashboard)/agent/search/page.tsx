'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/shared/dashboard-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';

const mockResults = [
  { id: 1, name: 'Grand Palace Hotel', city: 'Mumbai', stars: 5, price: 4500, meal: 'CP', available: true },
  { id: 2, name: 'Ocean View Resort', city: 'Goa', stars: 4, price: 3200, meal: 'MAP', available: true },
  { id: 3, name: 'Mountain Retreat', city: 'Shimla', stars: 3, price: 2100, meal: 'EP', available: false },
];

export default function HotelSearchPage() {
  const [searched, setSearched] = useState(false);

  return (
    <DashboardLayout role="agent">
      <h1 className="text-2xl font-bold mb-6">Search Hotels</h1>
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Input placeholder="Destination / City" />
            <Input type="date" placeholder="Check-in" />
            <Input type="date" placeholder="Check-out" />
            <Input type="number" placeholder="Rooms" min={1} defaultValue={1} />
            <Input type="number" placeholder="Adults" min={1} defaultValue={2} />
            <Input type="number" placeholder="Children" min={0} defaultValue={0} />
            <select className="border rounded-md px-3 py-2 text-sm">
              <option>Any Meal Plan</option>
              <option>EP</option><option>CP</option>
              <option>MAP</option><option>AP</option>
            </select>
            <select className="border rounded-md px-3 py-2 text-sm">
              <option>Any Star</option>
              <option>3 Star</option><option>4 Star</option><option>5 Star</option>
            </select>
          </div>
          <div className="flex gap-4 mt-4 items-center">
            <Input placeholder="Max Budget" type="number" className="max-w-[200px]" />
            <Button onClick={() => setSearched(true)}>Search</Button>
          </div>
        </CardContent>
      </Card>

      {searched && (
        <div className="space-y-4">
          {mockResults.map((h) => (
            <Card key={h.id}>
              <CardContent className="flex justify-between items-center py-4">
                <div>
                  <h3 className="font-semibold">{h.name}</h3>
                  <p className="text-sm text-gray-500">{h.city} | {'★'.repeat(h.stars)} | {h.meal}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold">{formatCurrency(h.price)}<span className="text-xs text-gray-500">/night</span></p>
                  <Badge variant={h.available ? 'default' : 'secondary'}>{h.available ? 'Available' : 'Sold Out'}</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
