'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const steps = ['Hotel Info', 'Address & Security'];

export default function HotelierRegisterPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    hotelName: '', ownerName: '', email: '', phone: '', starCategory: '',
    city: '', state: '', address: '', pincode: '', password: '', confirmPassword: '',
  });

  const update = (field: string, value: string) => setForm({ ...form, [field]: value });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Hotelier Registration</CardTitle>
          <div className="flex gap-2 mt-2">
            {steps.map((s, i) => (
              <div key={s} className={`flex-1 h-2 rounded ${i <= step ? 'bg-blue-600' : 'bg-gray-200'}`} />
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-1">Step {step + 1}: {steps[step]}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {step === 0 && (
            <>
              <Input placeholder="Hotel Name" value={form.hotelName} onChange={(e) => update('hotelName', e.target.value)} />
              <Input placeholder="Owner Name" value={form.ownerName} onChange={(e) => update('ownerName', e.target.value)} />
              <Input type="email" placeholder="Email" value={form.email} onChange={(e) => update('email', e.target.value)} />
              <Input placeholder="Phone" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
              <Input placeholder="Star Category (1-5)" value={form.starCategory} onChange={(e) => update('starCategory', e.target.value)} />
            </>
          )}
          {step === 1 && (
            <>
              <Input placeholder="City" value={form.city} onChange={(e) => update('city', e.target.value)} />
              <Input placeholder="State" value={form.state} onChange={(e) => update('state', e.target.value)} />
              <Input placeholder="Full Address" value={form.address} onChange={(e) => update('address', e.target.value)} />
              <Input placeholder="Pincode" value={form.pincode} onChange={(e) => update('pincode', e.target.value)} />
              <Input type="password" placeholder="Password" value={form.password} onChange={(e) => update('password', e.target.value)} />
              <Input type="password" placeholder="Confirm Password" value={form.confirmPassword} onChange={(e) => update('confirmPassword', e.target.value)} />
            </>
          )}
          <div className="flex justify-between pt-2">
            <Button variant="outline" onClick={() => setStep(step - 1)} disabled={step === 0}>Back</Button>
            {step < 1 ? (
              <Button onClick={() => setStep(step + 1)}>Next</Button>
            ) : (
              <Button>Submit Registration</Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
