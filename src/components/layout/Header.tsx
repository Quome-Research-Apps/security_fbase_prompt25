'use client';
import Link from 'next/link';
import {
  Bell,
  Briefcase,
  Home,
  LogOut,
  MessageSquare,
  Search,
  Settings,
  User,
  Users,
} from 'lucide-react';

import { ProLinkLogo } from '@/components/icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { currentUser } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Header() {
  const userProfileImage = PlaceHolderImages.find((p) => p.id === 'user-1');
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card">
      <div className="container mx-auto flex h-16 items-center px-4">
        <Link href="/" className="flex items-center gap-2">
          <ProLinkLogo className="h-8 w-8 text-primary" />
          <span className="hidden text-xl font-bold font-headline text-primary sm:inline-block">
            ProLink
          </span>
        </Link>
        <div className="ml-6 flex-1">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search"
              className="w-full rounded-full bg-background pl-10"
            />
          </div>
        </div>
        <nav className="hidden items-center space-x-1 md:flex">
          <NavItem href="/" icon={<Home />} label="Home" />
          <NavItem href="/network" icon={<Users />} label="My Network" />
          <NavItem href="/jobs" icon={<Briefcase />} label="Jobs" />
          <NavItem href="#" icon={<MessageSquare />} label="Messaging" />
          <NavItem href="#" icon={<Bell />} label="Notifications" />
        </nav>
        <div className="ml-4 flex items-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-10 w-10 rounded-full">
                <Avatar>
                  <AvatarImage src={userProfileImage?.imageUrl} />
                  <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <p className="font-bold">{currentUser.name}</p>
                <p className="text-xs font-normal text-muted-foreground">{currentUser.headline}</p>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/profile"><User className="mr-2" />Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuItem><Settings className="mr-2" />Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem><LogOut className="mr-2" />Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

function NavItem({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link href={href} className="flex flex-col items-center justify-center p-2 text-muted-foreground transition-colors hover:text-primary"
    >
        {icon}
        <span className="text-xs">{label}</span>
    </Link>
  );
}
