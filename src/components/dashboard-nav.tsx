'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Home, ShoppingCart, Carrot, LineChart, User, Bell } from 'lucide-react';
import { Badge } from './ui/badge';

interface DashboardNavProps {
  isMobile?: boolean;
}

export function DashboardNav({ isMobile = false }: DashboardNavProps) {
  const pathname = usePathname();

  const navItems = [
    { href: '/dashboard', label: 'Overview', icon: Home },
    { href: '/dashboard/market', label: 'Market', icon: ShoppingCart },
    { href: '/dashboard/products', label: 'My Products', icon: Carrot },
    { href: '/dashboard/orders', label: 'Orders', icon: Package, badge: '2' },
    { href: '/dashboard/trends', label: 'Market Trends', icon: LineChart },
    { href: '/dashboard/profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="grid items-start gap-2 px-2 text-sm font-medium lg:px-4">
      {navItems.map(({ href, label, icon: Icon, badge }) => (
        <Link
          key={label}
          href={href}
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
            {
              'bg-muted text-primary': pathname === href,
            }
          )}
        >
          <Icon className="h-4 w-4" />
          {label}
          {badge && <Badge className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full">{badge}</Badge>}
        </Link>
      ))}
    </nav>
  );
}
