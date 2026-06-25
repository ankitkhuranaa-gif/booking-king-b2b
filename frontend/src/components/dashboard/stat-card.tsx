'use client';
import { cn } from '@/lib/utils';

interface StatCardProps { title: string; value: string | number; icon: string; trend?: { value: number; isPositive: boolean }; className?: string; }

export function StatCard({ title, value, icon, trend, className }: StatCardProps) {
  return (
    <div className={cn('bg-white rounded-xl border p-5 hover:shadow-md transition-shadow', className)}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {trend && <p className={cn('text-xs font-medium mt-1', trend.isPositive ? 'text-green-600' : 'text-red-600')}>{trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}% <span className="text-gray-400">vs last month</span></p>}
        </div>
        <div className="w-11 h-11 bg-blue-50 rounded-lg flex items-center justify-center text-xl">{icon}</div>
      </div>
    </div>
  );
}
