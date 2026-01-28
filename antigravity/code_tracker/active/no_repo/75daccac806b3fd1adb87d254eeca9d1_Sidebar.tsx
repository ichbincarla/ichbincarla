ú<'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Building2,
    Users,
    Target,
    Calendar,
    Handshake,
    ListTodo,
    Star,
    Flame,
    Menu,
    X,
    Plus,
    Search
} from 'lucide-react';

interface SidebarProps {
    children: React.ReactNode;
}

const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Pipeline', href: '/pipeline', icon: Target },
    { name: 'Companies', href: '/companies', icon: Building2 },
    { name: 'Contacts', href: '/contacts', icon: Users },
    { name: 'Events', href: '/events', icon: Calendar },
    { name: 'Partnerships', href: '/partnerships', icon: Handshake },
];

const quickViews = [
    { name: 'To-Do MM', href: '/todo/mm', icon: ListTodo },
    { name: 'To-Do CC', href: '/todo/cc', icon: ListTodo },
    { name: 'VIP Contacts', href: '/contacts/vip', icon: Star },
    { name: 'Hot Deals', href: '/pipeline/hot', icon: Flame },
];

export default function Sidebar({ children }: SidebarProps) {
    const pathname = usePathname();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <div className="min-h-screen bg-background">
            {/* Mobile sidebar overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
        fixed top-0 left-0 z-50 h-full w-64 bg-primary text-white transform transition-transform duration-200 ease-in-out
        lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
                {/* Logo */}
                <div className="flex items-center justify-between h-16 px-4 border-b border-primary-light">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center font-bold text-lg">
                            A
                        </div>
                        <span className="text-lg font-semibold">AYAM CRM</span>
                    </Link>
                    <button
                        className="lg:hidden p-1 hover:bg-primary-light rounded"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="p-4 space-y-1">
                    {navigation.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${isActive
                                        ? 'bg-accent text-white'
                                        : 'text-white/80 hover:bg-primary-light hover:text-white'}
                `}
                            >
                                <item.icon size={18} />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* Quick Views */}
                <div className="px-4 mt-4">
                    <h3 className="px-3 text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">
                        Quick Views
                    </h3>
                    <nav className="space-y-1">
                        {quickViews.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`
                    flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors
                    ${isActive
                                            ? 'bg-accent/20 text-accent'
                                            : 'text-white/60 hover:bg-primary-light hover:text-white'}
                  `}
                                >
                                    <item.icon size={16} />
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* Team selector at bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-primary-light">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-sm font-medium text-primary">
                            MM
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">MarlÃ¨ne</p>
                            <p className="text-xs text-white/50">Sales Team</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main content */}
            <div className="lg:pl-64">
                {/* Top header */}
                <header className="sticky top-0 z-30 bg-card border-b border-border">
                    <div className="flex items-center justify-between h-16 px-4 lg:px-8">
                        {/* Mobile menu button */}
                        <button
                            className="lg:hidden p-2 -ml-2 hover:bg-muted rounded-lg"
                            onClick={() => setSidebarOpen(true)}
                        >
                            <Menu size={20} />
                        </button>

                        {/* Search bar */}
                        <div className="flex-1 max-w-md mx-4">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                                <input
                                    type="text"
                                    placeholder="Search companies, contacts, deals..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="input pl-10"
                                />
                            </div>
                        </div>

                        {/* Quick add button */}
                        <Link
                            href="/deals/new"
                            className="btn btn-primary"
                        >
                            <Plus size={18} />
                            <span className="hidden sm:inline">New Deal</span>
                        </Link>
                    </div>
                </header>

                {/* Page content */}
                <main className="p-4 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
ú<*cascade082Wfile:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/components/layout/Sidebar.tsx