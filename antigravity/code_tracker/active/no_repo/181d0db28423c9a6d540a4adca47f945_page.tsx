�'use client';

import DashboardStats from '@/components/dashboard/DashboardStats';
import ActivityWidget from '@/components/dashboard/ActivityWidget';
import Link from 'next/link';
import { ArrowRight, Target } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Visió general del pipeline de vendes
          </p>
        </div>
        <Link href="/pipeline" className="btn btn-primary">
          <Target size={18} />
          Veure Pipeline
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Stats */}
      <DashboardStats />

      {/* Two column layout for activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {/* Quick Actions / Recent Deals could go here */}
          <div className="card h-full">
            <h3 className="font-semibold mb-4">Pròxims Passos Recomanats</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 bg-accent/5 rounded-lg border border-accent/20">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <span className="text-lg">📞</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Seguiment de proposals</p>
                  <p className="text-xs text-muted-foreground">
                    Tens 2 proposals enviades fa més de 3 dies sense resposta
                  </p>
                </div>
                <Link href="/pipeline?filter=proposal" className="btn btn-ghost text-xs">
                  Veure
                </Link>
              </div>

              <div className="flex items-center gap-4 p-3 bg-secondary/5 rounded-lg border border-secondary/20">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <span className="text-lg">🎯</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Deals en negociació</p>
                  <p className="text-xs text-muted-foreground">
                    Hi ha oportunitats properes al tancament que necessiten atenció
                  </p>
                </div>
                <Link href="/pipeline/hot" className="btn btn-ghost text-xs">
                  Veure
                </Link>
              </div>

              <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg border border-border">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                  <span className="text-lg">📅</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Events propers</p>
                  <p className="text-xs text-muted-foreground">
                    Prepara les reunions i events de networking de les pròximes setmanes
                  </p>
                </div>
                <Link href="/events" className="btn btn-ghost text-xs">
                  Veure
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <ActivityWidget />
        </div>
      </div>
    </div>
  );
}
�*cascade082Ffile:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/app/page.tsx