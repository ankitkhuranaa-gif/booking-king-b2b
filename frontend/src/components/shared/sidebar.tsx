'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const adminLinks = [
  { title: 'Dashboard', href: '/admin', icon: '📊' },
  { title: 'Agents', href: '/admin/agents', icon: '👥' },
  { title: 'Hoteliers', href: '/admin/hoteliers', icon: '🏨' },
  { title: 'Hotels', href: '/admin/hotels', icon: '🏢' },
  { title: 'Bookings', href: '/admin/bookings', icon: '📋' },
  { title: 'Wallet', href: '/admin/wallet', icon: '💰' },
  { title: 'Reports', href: '/admin/reports', icon: '📈' },
  { title: 'Vouchers', href: '/admin/vouchers', icon: '🎫' },
  { title: 'Settings', href: '/admin/settings', icon: '⚙️' },
];
const agentLinks = [
  { title: 'Dashboard', href: '/agent', icon: '📊' },
  { title: 'Search Hotels', href: '/agent/search', icon: '🔍' },
  { title: 'My Bookings', href: '/agent/bookings', icon: '📋' },
  { title: 'Wallet', href: '/agent/wallet', icon: '💰' },
  { title: 'Vouchers', href: '/agent/vouchers', icon: '🎫' },
  { title: 'Profile', href: '/agent/profile', icon: '👤' },
];
const hotelierLinks = [
  { title: 'Dashboard', href: '/hotelier', icon: '📊' },
  { title: 'Rooms', href: '/hotelier/rooms', icon: '🛏️' },
  { title: 'Contracts', href: '/hotelier/contracts', icon: '📝' },
  { title: 'Bookings', href: '/hotelier/bookings', icon: '📋' },
  { title: 'Reports', href: '/hotelier/reports', icon: '📈' },
  { title: 'Profile', href: '/hotelier/profile', icon: '👤' },
];

interface SidebarProps { role: 'admin' | 'agent' | 'hotelier'; isOpen: boolean; onClose: () => void; }

export function Sidebar({ role, isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const links = role === 'admin' ? adminLinks : role === 'agent' ? agentLinks : hotelierLinks;
  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />}
      <aside className={cn('fixed top-0 left-0 h-full w-64 bg-white border-r shadow-sm z-50 transition-transform lg:translate-x-0 lg:static', isOpen ? 'translate-x-0' : '-translate-x-full')}>
        <div className="h-16 flex items-center gap-2 px-4 border-b">
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center"><span className="text-white font-bold text-sm">BK</span></div>
          <div><div className="font-bold text-sm">Booking King</div><div className="text-[10px] text-gray-500 uppercase">{role} Panel</div></div>
        </div>
        <nav className="p-3 space-y-1">
          {links.map((link) => {
            const isActive = pathname === link.href || (link.href !== `/${role}` && pathname?.startsWith(link.href));
            return (<Link key={link.href} href={link.href} onClick={onClose} className={cn('flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors', isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100')}><span className="text-lg">{link.icon}</span>{link.title}</Link>);
          })}
        </nav>
      </aside>
    </>
  );
}
