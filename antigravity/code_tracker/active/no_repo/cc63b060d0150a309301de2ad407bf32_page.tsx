�7'use client';

import { useState, useEffect } from 'react';
import { dealsStore, companiesStore } from '@/lib/store';
import { Deal } from '@/lib/types';
import { Flame, Building2, Euro, Calendar, User } from 'lucide-react';

export default function HotDealsPage() {
    const [deals, setDeals] = useState<Deal[]>([]);
    const [companies, setCompanies] = useState<Map<string, string>>(new Map());

    useEffect(() => {
        const hot = dealsStore.getAll()
            .filter(d => d.deal_stage === 'Proposal Sent' || d.deal_stage === 'Negotiation')
            .sort((a, b) => (b.deal_value_eur || 0) - (a.deal_value_eur || 0));
        setDeals(hot);

        const companyMap = new Map<string, string>();
        companiesStore.getAll().forEach(c => companyMap.set(c.id, c.name));
        setCompanies(companyMap);
    }, []);

    const totalValue = deals.reduce((sum, d) => sum + (d.deal_value_eur || 0), 0);
    const proposals = deals.filter(d => d.deal_stage === 'Proposal Sent');
    const negotiations = deals.filter(d => d.deal_stage === 'Negotiation');

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                        <Flame className="text-alert" size={28} />
                        Hot Deals
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Deals en fase avançada que requereixen atenció immediata
                    </p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="px-4 py-2 bg-card rounded-lg border border-border">
                        <p className="text-xs text-muted-foreground">Total Hot Pipeline</p>
                        <p className="text-xl font-bold text-accent">€{totalValue.toLocaleString()}</p>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="card bg-orange-50 border-orange-200">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 rounded-full bg-orange-500" />
                        <h3 className="font-semibold text-orange-700">Proposal Sent</h3>
                    </div>
                    <p className="text-3xl font-bold text-orange-600">{proposals.length}</p>
                    <p className="text-sm text-orange-600/70 mt-1">
                        €{proposals.reduce((sum, d) => sum + (d.deal_value_eur || 0), 0).toLocaleString()}
                    </p>
                </div>
                <div className="card bg-red-50 border-red-200">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <h3 className="font-semibold text-red-700">Negotiation</h3>
                    </div>
                    <p className="text-3xl font-bold text-red-600">{negotiations.length}</p>
                    <p className="text-sm text-red-600/70 mt-1">
                        €{negotiations.reduce((sum, d) => sum + (d.deal_value_eur || 0), 0).toLocaleString()}
                    </p>
                </div>
            </div>

            {/* Deals List */}
            <div className="space-y-4">
                {deals.map(deal => (
                    <div
                        key={deal.id}
                        className={`card flex flex-col sm:flex-row sm:items-center gap-4 ${deal.deal_stage === 'Negotiation' ? 'border-red-200 bg-red-50/50' : 'border-orange-200 bg-orange-50/50'
                            }`}
                    >
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-semibold text-foreground">{deal.deal_name}</h3>
                                <span className={`badge ${deal.deal_stage === 'Negotiation' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                                    }`}>
                                    {deal.deal_stage}
                                </span>
                            </div>

                            {deal.company_id && companies.get(deal.company_id) && (
                                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                    <Building2 size={14} />
                                    {companies.get(deal.company_id)}
                                </div>
                            )}

                            {deal.notes && (
                                <p className="text-sm text-muted-foreground mt-2">{deal.notes}</p>
                            )}
                        </div>

                        <div className="flex items-center gap-6 flex-shrink-0">
                            {deal.deal_value_eur && (
                                <div className="text-center">
                                    <p className="text-xs text-muted-foreground">Valor</p>
                                    <p className="text-lg font-bold text-accent flex items-center gap-1">
                                        <Euro size={16} />
                                        {deal.deal_value_eur.toLocaleString()}
                                    </p>
                                </div>
                            )}

                            <div className="text-center">
                                <p className="text-xs text-muted-foreground">Prob.</p>
                                <p className="text-lg font-bold">{deal.probability_percent}%</p>
                            </div>

                            <div className={`
                w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium
                ${deal.owner === 'MM' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}
              `}>
                                {deal.owner}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {deals.length === 0 && (
                <div className="text-center py-12">
                    <Flame size={48} className="mx-auto text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground">No hi ha deals calents en aquest moment</p>
                    <p className="text-sm text-muted-foreground mt-1">
                        Els deals apareixeran aquí quan estiguin en fase de Proposal Sent o Negotiation
                    </p>
                </div>
            )}
        </div>
    );
}
�7*cascade082Sfile:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/app/pipeline/hot/page.tsx