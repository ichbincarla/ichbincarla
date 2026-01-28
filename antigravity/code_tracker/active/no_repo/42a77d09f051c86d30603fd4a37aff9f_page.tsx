訩'use client';

import { useState, useEffect } from 'react';
import { partnershipsStore } from '@/lib/store';
import { Partnership } from '@/lib/types';
import { Handshake, Plus, Mail, Check, Clock, X } from 'lucide-react';

const PARTNER_TYPES = ['Referral Partner', 'Collab', 'Media', 'Venue', 'Other'];
const STATUSES = ['Active', 'Prospect', 'Inactive'];

export default function PartnershipsPage() {
    const [partnerships, setPartnerships] = useState<Partnership[]>([]);
    const [showAddModal, setShowAddModal] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setPartnerships(partnershipsStore.getAll());
    };

    const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        partnershipsStore.create({
            partner_name: formData.get('partner_name') as string,
            partner_type: formData.get('partner_type') as any || null,
            contact_name: formData.get('contact_name') as string || null,
            contact_email: formData.get('contact_email') as string || null,
            status: (formData.get('status') as any) || 'Prospect',
            commission_percent: formData.get('commission_percent') ? Number(formData.get('commission_percent')) : null,
            notes: formData.get('notes') as string || null,
        });
        loadData();
        setShowAddModal(false);
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Active': return <Check size={14} className="text-accent" />;
            case 'Prospect': return <Clock size={14} className="text-secondary" />;
            case 'Inactive': return <X size={14} className="text-alert" />;
            default: return null;
        }
    };

    const grouped = {
        Active: partnerships.filter(p => p.status === 'Active'),
        Prospect: partnerships.filter(p => p.status === 'Prospect'),
        Inactive: partnerships.filter(p => p.status === 'Inactive'),
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Partnerships & Collabs</h1>
                    <p className="text-muted-foreground mt-1">
                        {partnerships.length} partners 路 {grouped.Active.length} actius
                    </p>
                </div>
                <button onClick={() => setShowAddModal(true)} className="btn btn-primary">
                    <Plus size={18} />
                    Nou Partner
                </button>
            </div>

            {/* Groups */}
            {Object.entries(grouped).map(([status, items]) => (
                items.length > 0 && (
                    <div key={status}>
                        <h2 className="font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                            {getStatusIcon(status)}
                            {status} ({items.length})
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {items.map(partner => (
                                <div key={partner.id} className="card">
                                    <div className="flex items-start justify-between mb-2">
                                        <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                                            <Handshake size={20} className="text-secondary" />
                                        </div>
                                        {partner.partner_type && (
                                            <span className="badge badge-secondary">{partner.partner_type}</span>
                                        )}
                                    </div>
                                    <h3 className="font-semibold">{partner.partner_name}</h3>
                                    {partner.contact_name && (
                                        <p className="text-sm text-muted-foreground mt-1">
                                            {partner.contact_name}
                                        </p>
                                    )}
                                    {partner.contact_email && (
                                        <a
                                            href={`mailto:${partner.contact_email}`}
                                            className="flex items-center gap-1 text-sm text-accent mt-2 hover:underline"
                                        >
                                            <Mail size={14} />
                                            {partner.contact_email}
                                        </a>
                                    )}
                                    {partner.commission_percent && (
                                        <p className="text-sm font-medium text-accent mt-2">
                                            {partner.commission_percent}% comissi贸
                                        </p>
                                    )}
                                    {partner.notes && (
                                        <p className="text-xs text-muted-foreground mt-2">{partner.notes}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )
            ))}

            {partnerships.length === 0 && (
                <div className="text-center py-12">
                    <Handshake size={48} className="mx-auto text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground">No hi ha partnerships</p>
                </div>
            )}

            {/* Add Modal */}
            {showAddModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="bg-card w-full max-w-lg mx-4 rounded-xl shadow-xl p-6">
                        <h2 className="text-xl font-bold mb-4">Nou Partner</h2>
                        <form onSubmit={handleAdd} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Nom del partner *</label>
                                <input name="partner_name" required className="input" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Tipus</label>
                                    <select name="partner_type" className="select">
                                        <option value="">Selecciona...</option>
                                        {PARTNER_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Estat</label>
                                    <select name="status" className="select">
                                        {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Contacte</label>
                                    <input name="contact_name" className="input" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Email</label>
                                    <input name="contact_email" type="email" className="input" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Comissi贸 (%)</label>
                                <input name="commission_percent" type="number" min="0" max="100" className="input w-32" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Notes</label>
                                <textarea name="notes" className="input" rows={2} />
                            </div>
                            <div className="flex justify-end gap-3 pt-4">
                                <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-secondary">
                                    Cancel路lar
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Crear Partner
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
訩*cascade082Sfile:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/app/partnerships/page.tsx