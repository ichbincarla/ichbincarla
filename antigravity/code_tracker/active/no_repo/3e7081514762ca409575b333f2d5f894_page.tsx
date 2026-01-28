ó4'use client';

import { useState, useEffect } from 'react';
import { dealsStore, activitiesStore, companiesStore } from '@/lib/store';
import { Deal, Activity } from '@/lib/types';
import { Target, Building2, Euro, Calendar, Plus, Clock } from 'lucide-react';
import Link from 'next/link';

export default function TodoMMPage() {
    const [deals, setDeals] = useState<Deal[]>([]);
    const [pendingActivities, setPendingActivities] = useState<Activity[]>([]);
    const [companies, setCompanies] = useState<Map<string, string>>(new Map());

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        // Get MM's active deals
        const mmDeals = dealsStore.getAll()
            .filter(d => d.owner === 'MM' && d.deal_stage !== 'Closed Won' && d.deal_stage !== 'Closed Lost')
            .sort((a, b) => {
                // Sort by expected close date, then by value
                if (a.expected_close_date && b.expected_close_date) {
                    return a.expected_close_date.localeCompare(b.expected_close_date);
                }
                return (b.deal_value_eur || 0) - (a.deal_value_eur || 0);
            });
        setDeals(mmDeals);

        // Get pending activities for MM
        const today = new Date().toISOString().split('T')[0];
        const pending = activitiesStore.getAll()
            .filter(a => a.owner === 'MM' && a.next_action_date && a.next_action_date <= today)
            .sort((a, b) => (a.next_action_date || '').localeCompare(b.next_action_date || ''));
        setPendingActivities(pending);

        // Company lookup
        const companyMap = new Map<string, string>();
        companiesStore.getAll().forEach(c => companyMap.set(c.id, c.name));
        setCompanies(companyMap);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-bold text-xl">
                    MM
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-foreground">To-Do MarlÃ¨ne</h1>
                    <p className="text-muted-foreground mt-1">
                        {deals.length} deals actius Â· {pendingActivities.length} accions pendents
                    </p>
                </div>
            </div>

            {/* Pending Actions Alert */}
            {pendingActivities.length > 0 && (
                <div className="card bg-alert/5 border-alert/20">
                    <h3 className="font-semibold text-alert mb-3 flex items-center gap-2">
                        <Clock size={18} />
                        Accions Pendents ({pendingActivities.length})
                    </h3>
                    <div className="space-y-2">
                        {pendingActivities.map(activity => (
                            <div key={activity.id} className="flex items-center gap-3 p-2 bg-white rounded-lg">
                                <input type="checkbox" className="w-4 h-4 rounded" />
                                <span className="flex-1 text-sm">{activity.next_action}</span>
                                <span className="text-xs text-alert">{activity.next_action_date}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Deals Table */}
            <div className="card p-0 overflow-hidden">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Deal</th>
                            <th>Empresa</th>
                            <th>Stage</th>
                            <th>Valor</th>
                            <th>Expected Close</th>
                        </tr>
                    </thead>
                    <tbody>
                        {deals.map(deal => (
                            <tr key={deal.id} className="cursor-pointer hover:bg-muted/50">
                                <td>
                                    <div className="flex items-center gap-2">
                                        <Target size={16} className="text-accent" />
                                        <span className="font-medium">{deal.deal_name}</span>
                                    </div>
                                </td>
                                <td>
                                    {deal.company_id && companies.get(deal.company_id) ? (
                                        <div className="flex items-center gap-1 text-muted-foreground">
                                            <Building2 size={14} />
                                            {companies.get(deal.company_id)}
                                        </div>
                                    ) : '-'}
                                </td>
                                <td>
                                    <span className="badge badge-secondary">{deal.deal_stage}</span>
                                </td>
                                <td>
                                    {deal.deal_value_eur ? (
                                        <div className="flex items-center gap-1 font-medium text-accent">
                                            <Euro size={14} />
                                            {deal.deal_value_eur.toLocaleString()}
                                        </div>
                                    ) : '-'}
                                </td>
                                <td>
                                    {deal.expected_close_date ? (
                                        <div className="flex items-center gap-1 text-muted-foreground">
                                            <Calendar size={14} />
                                            {new Date(deal.expected_close_date).toLocaleDateString('ca-ES')}
                                        </div>
                                    ) : '-'}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {deals.length === 0 && (
                <div className="text-center py-12">
                    <Target size={48} className="mx-auto text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground">No hi ha deals assignats a MM</p>
                </div>
            )}
        </div>
    );
}
ó4*cascade082Nfile:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/app/todo/mm/page.tsx