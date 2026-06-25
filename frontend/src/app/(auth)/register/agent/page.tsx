'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const steps = ['Company Info', 'Documents', 'Security'];

export default function AgentRegisterPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    companyName: '', contactPerson: '', email: '', phone: '', address: '',
    panNumber: '', gstNumber: '', panFile: null as File | null, gstFile: null as File | null,
    password: '', confirmPassword: '',
  });

  const update = (field: string, value: string) => setForm({ ...form, [field]: value });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Agent Registration</CardTitle>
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
              <Input placeholder="Company Name" value={form.companyName} onChange={(e) => update('companyName', e.target.value)} />
              <Input placeholder="Contact Person" value={form.contactPerson} onChange={(e) => update('contactPerson', e.target.value)} />
              <Input type="email" placeholder="Email" value={form.email} onChange={(e) => update('email', e.target.value)} />
              <Input placeholder="Phone" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
              <Input placeholder="Address" value={form.address} onChange={(e) => update('address', e.target.value)} />
            </>
          )}
          {step === 1 && (
            <>
              <Input placeholder="PAN Number" value={form.panNumber} onChange={(e) => update('panNumber', e.target.value)} />
              <Input placeholder="GST Number" value={form.gstNumber} onChange={(e) => update('gstNumber', e.target.value)} />
              <div>
                <label className="text-sm font-medium">PAN Card Upload</label>
                <Input type="file" onChange={(e) => setForm({ ...form, panFile: e.target.files?.[0] || null })} />
              </div>
              <div>
                <label className="text-sm font-medium">GST Certificate Upload</label>
                <Input type="file" onChange={(e) => setForm({ ...form, gstFile: e.target.files?.[0] || null })} />
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <Input type="password" placeholder="Password" value={form.password} onChange={(e) => update('password', e.target.value)} />
              <Input type="password" placeholder="Confirm Password" value={form.confirmPassword} onChange={(e) => update('confirmPassword', e.target.value)} />
            </>
          )}
          <div className="flex justify-between pt-2">
            <Button variant="outline" onClick={() => setStep(step - 1)} disabled={step === 0}>Back</Button>
            {step < 2 ? (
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
