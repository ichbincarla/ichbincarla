�K'use client';

import { useState, useEffect } from 'react';
import { dealsStore, activitiesStore, companiesStore } from '@/lib/store';
import { Deal, Activity, DEAL_STAGES, DealStage } from '@/lib/types';
import { TrendingUp, Euro, Target, Users, AlertTriangle, Clock, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatsCardProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    trend?: number;
    subtitle?: string;
    color?: string;
}

function StatsCard({ title, value, icon, trend, subtitle, color = 'accent' }: StatsCardProps) {
    return (
        <div className="card">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm text-muted-foreground">{title}</p>
                    <p className="text-2xl font-bold mt-1">{value}</p>
                    {subtitle && (
                        <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
                    )}
                </div>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-${color}/10`} style={{ backgroundColor: `var(--${color})20` }}>
                    {icon}
                </div>
            </div>
            {typeof trend === 'number' && (
                <div className={`flex items-center gap-1 mt-3 text-xs ${trend >= 0 ? 'text-accent' : 'text-alert'}`}>
                    {trend >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    <span>{Math.abs(trend)}% vs last week</span>
                </div>
            )}
        </div>
    );
}

export default function DashboardStats() {
    const [deals, setDeals] = useState<Deal[]>([]);
    const [activities, setActivities] = useState<Activity[]>([]);

    useEffect(() => {
        setDeals(dealsStore.getAll());
        setActivities(activitiesStore.getAll());
    }, []);

    // Calculate stats
    const activeDeals = deals.filter(d =>
        d.deal_stage !== 'Closed Won' && d.deal_stage !== 'Closed Lost'
    );

    const totalPipelineValue = activeDeals.reduce((sum, d) => sum + (d.deal_value_eur || 0), 0);

    const weightedPipeline = activeDeals.reduce((sum, d) =>
        sum + ((d.deal_value_eur || 0) * (d.probability_percent / 100)), 0
    );

    const closedWonDeals = deals.filter(d => d.deal_stage === 'Closed Won');
    const totalWonValue = closedWonDeals.reduce((sum, d) => sum + (d.deal_value_eur || 0), 0);

    const hotDeals = deals.filter(d =>
        d.deal_stage === 'Proposal Sent' || d.deal_stage === 'Negotiation'
    );

    const dealsByOwner = {
        MM: activeDeals.filter(d => d.owner === 'MM').length,
        CC: activeDeals.filter(d => d.owner === 'CC').length,
    };

    // Check for stale deals (no activity in 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const staleDeals = activeDeals.filter(d => {
        const lastActivity = activities
            .filter(a => a.deal_id === d.id)
            .sort((a, b) => new Date(b.activity_date).getTime() - new Date(a.activity_date).getTime())[0];

        if (!lastActivity) return true; // No activity ever
        return new Date(lastActivity.activity_date) < sevenDaysAgo;
    });

    return (
        <div className="space-y-6">
            {/* Main stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatsCard
                    title="Total Pipeline"
                    value={`€${totalPipelineValue.toLocaleString()}`}
                    icon={<Euro className="text-accent" size={20} />}
                    subtitle={`${activeDeals.length} active deals`}
                />
                <StatsCard
                    title="Weighted Forecast"
                    value={`€${Math.round(weightedPipeline).toLocaleString()}`}
                    icon={<Target className="text-secondary" size={20} />}
                    color="secondary"
                    subtitle="Expected revenue"
                />
                <StatsCard
                    title="Closed Won"
                    value={`€${totalWonValue.toLocaleString()}`}
                    icon={<TrendingUp className="text-accent" size={20} />}
                    subtitle={`${closedWonDeals.length} deals`}
                />
                <StatsCard
                    title="Hot Deals"
                    value={hotDeals.length}
                    icon={<Target className="text-alert" size={20} />}
                    color="alert"
                    subtitle="Proposal + Negotiation"
                />
            </div>

            {/* Alerts section */}
            {staleDeals.length > 0 && (
                <div className="card bg-alert/5 border-alert/20">
                    <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-alert/10 flex items-center justify-center flex-shrink-0">
                            <AlertTriangle className="text-alert" size={20} />
                        </div>
                        <div>
                            <h3 className="font-semibold text-alert">Atenció: {staleDeals.length} deals sense activitat</h3>
                            <p className="text-sm text-muted-foreground mt-1">
                                Aquests deals no tenen cap activitat registrada en els últims 7 dies:
                            </p>
                            <ul className="mt-2 space-y-1">
                                {staleDeals.slice(0, 5).map(deal => (
                                    <li key={deal.id} className="text-sm text-foreground">
                                        • {deal.deal_name} <span className="text-muted-foreground">({deal.owner})</span>
                                    </li>
                                ))}
                                {staleDeals.length > 5 && (
                                    <li className="text-sm text-muted-foreground">...i {staleDeals.length - 5} més</li>
                                )}
                            </ul>
                        </div>
                    </div>
                </div>
            )}

            {/* Deals by owner */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="card">
                    <h3 className="font-semibold mb-4">Deals per Owner</h3>
                    <div className="space-y-4">
                        <div>
                            <div className="flex items-center justify-between mb-1">
                                <span className="text-sm text-muted-foreground">MM (Marlène)</span>
                                <span className="text-sm font-medium">{dealsByOwner.MM} deals</span>
                            </div>
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-purple-500 rounded-full"
                                    style={{ width: `${activeDeals.length > 0 ? (dealsByOwner.MM / activeDeals.length * 100) : 0}%` }}
                                />
                            </div>
                        </div>
                        <div>
                            <div className="flex items-center justify-between mb-1">
                                <span className="text-sm text-muted-foreground">CC (Carla)</span>
                                <span className="text-sm font-medium">{dealsByOwner.CC} deals</span>
                            </div>
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-blue-500 rounded-full"
                                    style={{ width: `${activeDeals.length > 0 ? (dealsByOwner.CC / activeDeals.length * 100) : 0}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stage breakdown */}
                <div className="card">
                    <h3 className="font-semibold mb-4">Pipeline per Stage</h3>
                    <div className="space-y-2">
                        {DEAL_STAGES.filter(s => s.stage !== 'Closed Won' && s.stage !== 'Closed Lost').map(({ stage, color }) => {
                            const stageDeals = activeDeals.filter(d => d.deal_stage === stage);
                            const stageValue = stageDeals.reduce((sum, d) => sum + (d.deal_value_eur || 0), 0);
                            return (
                                <div key={stage} className="flex items-center gap-3">
                                    <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                                    <span className="text-sm flex-1 truncate">{stage}</span>
                                    <span className="text-sm text-muted-foreground">{stageDeals.length}</span>
                                    <span className="text-sm font-medium w-24 text-right">€{stageValue.toLocaleString()}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
�K*cascade082afile:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/components/dashboard/DashboardStats.tsx