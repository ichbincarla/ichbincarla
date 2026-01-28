�J'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { dealsStore, companiesStore, contactsStore } from '@/lib/store';
import { Company, Contact, DEAL_STAGES, DEAL_SOURCES, DealStage, DealSource, Owner } from '@/lib/types';
import { ArrowLeft, Target } from 'lucide-react';
import Link from 'next/link';

export default function NewDealPage() {
    const router = useRouter();
    const [companies, setCompanies] = useState<Company[]>([]);
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [selectedCompany, setSelectedCompany] = useState<string>('');

    useEffect(() => {
        setCompanies(companiesStore.getAll());
        setContacts(contactsStore.getAll());
    }, []);

    const filteredContacts = selectedCompany
        ? contacts.filter(c => c.company_id === selectedCompany)
        : contacts;

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        dealsStore.create({
            deal_name: formData.get('deal_name') as string,
            company_id: formData.get('company_id') as string || null,
            contact_id: formData.get('contact_id') as string || null,
            deal_value_eur: formData.get('deal_value_eur') ? Number(formData.get('deal_value_eur')) : null,
            deal_stage: (formData.get('deal_stage') as DealStage) || 'Lead',
            expected_close_date: formData.get('expected_close_date') as string || null,
            source: (formData.get('source') as DealSource) || null,
            source_detail: formData.get('source_detail') as string || null,
            owner: (formData.get('owner') as Owner) || 'MM',
            lost_reason: null,
            notes: formData.get('notes') as string || null,
            closed_at: null,
        });

        router.push('/pipeline');
    };

    return (
        <div className="max-w-2xl mx-auto animate-fade-in">
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <Link href="/pipeline" className="btn btn-ghost">
                    <ArrowLeft size={18} />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                        <Target size={24} className="text-accent" />
                        Nou Deal
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Afegeix una nova oportunitat al pipeline
                    </p>
                </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="card space-y-6">
                {/* Basic Info */}
                <div>
                    <h3 className="font-semibold mb-4">Informació Bàsica</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Nom del deal *</label>
                            <input
                                name="deal_name"
                                required
                                className="input"
                                placeholder="Ex: Delonghi Workshop Q1, Amadeus Training..."
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Valor (€)</label>
                                <input
                                    name="deal_value_eur"
                                    type="number"
                                    min="0"
                                    step="100"
                                    className="input"
                                    placeholder="1500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Owner *</label>
                                <select name="owner" required className="select">
                                    <option value="MM">MM (Marlène)</option>
                                    <option value="CC">CC (Carla)</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Company & Contact */}
                <div>
                    <h3 className="font-semibold mb-4">Empresa & Contacte</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Empresa</label>
                            <select
                                name="company_id"
                                className="select"
                                value={selectedCompany}
                                onChange={(e) => setSelectedCompany(e.target.value)}
                            >
                                <option value="">Selecciona empresa...</option>
                                {companies.map(c => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Contacte principal</label>
                            <select name="contact_id" className="select">
                                <option value="">Selecciona contacte...</option>
                                {filteredContacts.map(c => (
                                    <option key={c.id} value={c.id}>{c.full_name}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Pipeline Info */}
                <div>
                    <h3 className="font-semibold mb-4">Pipeline</h3>
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Stage</label>
                                <select name="deal_stage" className="select">
                                    {DEAL_STAGES.filter(s => s.stage !== 'Closed Won' && s.stage !== 'Closed Lost').map(s => (
                                        <option key={s.stage} value={s.stage}>
                                            {s.stage} ({s.probability}%)
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Expected Close</label>
                                <input name="expected_close_date" type="date" className="input" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Font</label>
                                <select name="source" className="select">
                                    <option value="">Selecciona...</option>
                                    {DEAL_SOURCES.map(s => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Detall font</label>
                                <input
                                    name="source_detail"
                                    className="input"
                                    placeholder="Nom event, qui va referir..."
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Notes */}
                <div>
                    <label className="block text-sm font-medium mb-1">Notes</label>
                    <textarea
                        name="notes"
                        className="input"
                        rows={3}
                        placeholder="Notes adicionals sobre el deal..."
                    />
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 pt-4 border-t border-border">
                    <Link href="/pipeline" className="btn btn-secondary">
                        Cancel·lar
                    </Link>
                    <button type="submit" className="btn btn-primary">
                        <Target size={18} />
                        Crear Deal
                    </button>
                </div>
            </form>
        </div>
    );
}
�J*cascade082Pfile:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/app/deals/new/page.tsx