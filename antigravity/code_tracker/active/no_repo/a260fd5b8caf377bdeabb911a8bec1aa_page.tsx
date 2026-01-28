÷'use client';

import KanbanBoard from '@/components/pipeline/KanbanBoard';
import { dealsStore } from '@/lib/store';
import { useState, useEffect } from 'react';
import { Euro, Target, TrendingUp } from 'lucide-react';

export default function PipelinePage() {
    const [stats, setStats] = useState({ total: 0, weighted: 0, count: 0 });

    useEffect(() => {
        const deals = dealsStore.getAll().filter(d =>
            d.deal_stage !== 'Closed Won' && d.deal_stage !== 'Closed Lost'
        );
        const total = deals.reduce((sum, d) => sum + (d.deal_value_eur || 0), 0);
        const weighted = deals.reduce((sum, d) =>
            sum + ((d.deal_value_eur || 0) * (d.probability_percent / 100)), 0
        );
        setStats({ total, weighted: Math.round(weighted), count: deals.length });
    }, []);

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Sales Pipeline</h1>
                    <p className="text-muted-foreground mt-1">
                        Arrossega els deals entre columnes per actualitzar el seu estat
                    </p>
                </div>

                {/* Quick stats */}
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-lg border border-border">
                        <Target size={18} className="text-accent" />
                        <div>
                            <p className="text-xs text-muted-foreground">Deals Actius</p>
                            <p className="text-lg font-bold">{stats.count}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-lg border border-border">
                        <Euro size={18} className="text-secondary" />
                        <div>
                            <p className="text-xs text-muted-foreground">Pipeline Total</p>
                            <p className="text-lg font-bold">â‚¬{stats.total.toLocaleString()}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-lg border border-border">
                        <TrendingUp size={18} className="text-accent" />
                        <div>
                            <p className="text-xs text-muted-foreground">Forecast</p>
                            <p className="text-lg font-bold">â‚¬{stats.weighted.toLocaleString()}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Kanban Board */}
            <div className="overflow-x-auto -mx-4 lg:-mx-8 px-4 lg:px-8">
                <KanbanBoard />
            </div>
        </div>
    );
}
÷*cascade082Ofile:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/app/pipeline/page.tsx