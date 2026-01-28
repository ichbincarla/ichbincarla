žp'use client';

import { useState, useEffect } from 'react';
import { contactsStore, companiesStore } from '@/lib/store';
import { Contact, Company, CONTACT_TYPES } from '@/lib/types';
import { Users, Plus, Search, Star, Award, Building2, Mail, Phone } from 'lucide-react';

export default function ContactsPage() {
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [companies, setCompanies] = useState<Map<string, Company>>(new Map());
    const [searchQuery, setSearchQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState<string>('');
    const [showVIPOnly, setShowVIPOnly] = useState(false);
    const [showAddModal, setShowAddModal] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setContacts(contactsStore.getAll());
        const companyMap = new Map<string, Company>();
        companiesStore.getAll().forEach(c => companyMap.set(c.id, c));
        setCompanies(companyMap);
    };

    const filteredContacts = contacts.filter(c => {
        const matchesSearch = c.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.role?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesType = !typeFilter || c.contact_type === typeFilter;
        const matchesVIP = !showVIPOnly || c.is_vip || c.is_ambassador;
        return matchesSearch && matchesType && matchesVIP;
    });

    const handleAddContact = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        contactsStore.create({
            full_name: formData.get('full_name') as string,
            company_id: formData.get('company_id') as string || null,
            role: formData.get('role') as string || null,
            email: formData.get('email') as string || null,
            phone: formData.get('phone') as string || null,
            linkedin_url: formData.get('linkedin_url') as string || null,
            contact_type: (formData.get('contact_type') as any) || 'Influencer',
            is_vip: formData.get('is_vip') === 'on',
            is_ambassador: formData.get('is_ambassador') === 'on',
            notes: formData.get('notes') as string || null,
        });
        loadData();
        setShowAddModal(false);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Contactes</h1>
                    <p className="text-muted-foreground mt-1">
                        {contacts.length} contactes Â· {contacts.filter(c => c.is_vip).length} VIPs
                    </p>
                </div>
                <button onClick={() => setShowAddModal(true)} className="btn btn-primary">
                    <Plus size={18} />
                    Nou Contacte
                </button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input
                        type="text"
                        placeholder="Buscar per nom o rol..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="input pl-10"
                    />
                </div>
                <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="select w-full sm:w-48"
                >
                    <option value="">Tots els tipus</option>
                    {CONTACT_TYPES.map(t => (
                        <option key={t} value={t}>{t}</option>
                    ))}
                </select>
                <button
                    onClick={() => setShowVIPOnly(!showVIPOnly)}
                    className={`btn ${showVIPOnly ? 'btn-primary' : 'btn-secondary'}`}
                >
                    <Star size={16} />
                    VIPs
                </button>
            </div>

            {/* Contacts Table */}
            <div className="card overflow-hidden p-0">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Nom</th>
                            <th>Empresa</th>
                            <th>Rol</th>
                            <th>Tipus</th>
                            <th>Contacte</th>
                            <th>Estat</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredContacts.map(contact => {
                            const company = contact.company_id ? companies.get(contact.company_id) : null;
                            return (
                                <tr key={contact.id} className="cursor-pointer">
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium text-primary">
                                                {contact.full_name.charAt(0)}
                                            </div>
                                            <span className="font-medium">{contact.full_name}</span>
                                        </div>
                                    </td>
                                    <td>
                                        {company ? (
                                            <div className="flex items-center gap-1.5 text-muted-foreground">
                                                <Building2 size={14} />
                                                {company.name}
                                            </div>
                                        ) : (
                                            <span className="text-muted-foreground">-</span>
                                        )}
                                    </td>
                                    <td className="text-muted-foreground">{contact.role || '-'}</td>
                                    <td>
                                        <span className="badge badge-secondary">{contact.contact_type}</span>
                                    </td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            {contact.email && (
                                                <a href={`mailto:${contact.email}`} className="p-1.5 hover:bg-muted rounded">
                                                    <Mail size={14} className="text-muted-foreground" />
                                                </a>
                                            )}
                                            {contact.phone && (
                                                <a href={`tel:${contact.phone}`} className="p-1.5 hover:bg-muted rounded">
                                                    <Phone size={14} className="text-muted-foreground" />
                                                </a>
                                            )}
                                        </div>
                                    </td>
                                    <td>
                                        <div className="flex items-center gap-1">
                                            {contact.is_vip && (
                                                <span className="badge badge-accent flex items-center gap-1">
                                                    <Star size={10} />
                                                    VIP
                                                </span>
                                            )}
                                            {contact.is_ambassador && (
                                                <span className="badge badge-secondary flex items-center gap-1">
                                                    <Award size={10} />
                                                    Embaixador
                                                </span>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {filteredContacts.length === 0 && (
                <div className="text-center py-12">
                    <Users size={48} className="mx-auto text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground">No s&apos;han trobat contactes</p>
                </div>
            )}

            {/* Add Modal */}
            {showAddModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="bg-card w-full max-w-lg mx-4 rounded-xl shadow-xl p-6 max-h-[90vh] overflow-y-auto">
                        <h2 className="text-xl font-bold mb-4">Nou Contacte</h2>
                        <form onSubmit={handleAddContact} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Nom complet *</label>
                                <input name="full_name" required className="input" placeholder="Nom i cognoms" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Empresa</label>
                                <select name="company_id" className="select">
                                    <option value="">Sense empresa</option>
                                    {companiesStore.getAll().map(c => (
                                        <option key={c.id} value={c.id}>{c.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Rol</label>
                                    <input name="role" className="input" placeholder="CEO, HR Director..." />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Tipus</label>
                                    <select name="contact_type" className="select">
                                        {CONTACT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Email</label>
                                    <input name="email" type="email" className="input" placeholder="email@empresa.com" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">TelÃ¨fon</label>
                                    <input name="phone" type="tel" className="input" placeholder="+34..." />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">LinkedIn URL</label>
                                <input name="linkedin_url" type="url" className="input" placeholder="https://linkedin.com/in/..." />
                            </div>
                            <div className="flex gap-6">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input name="is_vip" type="checkbox" className="w-4 h-4 rounded" />
                                    <Star size={16} className="text-accent" />
                                    <span className="text-sm">VIP</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input name="is_ambassador" type="checkbox" className="w-4 h-4 rounded" />
                                    <Award size={16} className="text-secondary" />
                                    <span className="text-sm">Embaixador</span>
                                </label>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Notes</label>
                                <textarea name="notes" className="input" rows={3} placeholder="Notes adicionals..." />
                            </div>
                            <div className="flex justify-end gap-3 pt-4">
                                <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-secondary">
                                    CancelÂ·lar
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Crear Contacte
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
žp*cascade082Ofile:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/app/contacts/page.tsx