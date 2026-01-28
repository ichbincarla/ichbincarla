ª5'use client';

import { useState, useEffect } from 'react';
import { contactsStore, companiesStore } from '@/lib/store';
import { Contact, Company } from '@/lib/types';
import { Star, Award, Building2, Mail, Phone } from 'lucide-react';

export default function VIPContactsPage() {
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [companies, setCompanies] = useState<Map<string, Company>>(new Map());

    useEffect(() => {
        const vips = contactsStore.getAll().filter(c => c.is_vip || c.is_ambassador);
        setContacts(vips);

        const companyMap = new Map<string, Company>();
        companiesStore.getAll().forEach(c => companyMap.set(c.id, c));
        setCompanies(companyMap);
    }, []);

    const vipContacts = contacts.filter(c => c.is_vip);
    const ambassadors = contacts.filter(c => c.is_ambassador);

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                    <Star className="text-accent" size={28} />
                    VIP Contacts
                </h1>
                <p className="text-muted-foreground mt-1">
                    {vipContacts.length} VIPs Â· {ambassadors.length} Embaixadors
                </p>
            </div>

            {/* VIPs */}
            {vipContacts.length > 0 && (
                <div>
                    <h2 className="font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                        <Star size={16} className="text-accent" />
                        VIPs ({vipContacts.length})
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {vipContacts.map(contact => {
                            const company = contact.company_id ? companies.get(contact.company_id) : null;
                            return (
                                <div key={contact.id} className="card border-accent/30 bg-accent/5">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-lg font-medium text-accent">
                                            {contact.full_name.charAt(0)}
                                        </div>
                                        <div>
                                            <h3 className="font-semibold">{contact.full_name}</h3>
                                            {contact.role && (
                                                <p className="text-sm text-muted-foreground">{contact.role}</p>
                                            )}
                                        </div>
                                    </div>
                                    {company && (
                                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-2">
                                            <Building2 size={14} />
                                            {company.name}
                                        </div>
                                    )}
                                    <div className="flex gap-2 mt-3">
                                        {contact.email && (
                                            <a href={`mailto:${contact.email}`} className="btn btn-ghost text-xs">
                                                <Mail size={14} /> Email
                                            </a>
                                        )}
                                        {contact.phone && (
                                            <a href={`tel:${contact.phone}`} className="btn btn-ghost text-xs">
                                                <Phone size={14} /> Trucar
                                            </a>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Ambassadors */}
            {ambassadors.length > 0 && (
                <div>
                    <h2 className="font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                        <Award size={16} className="text-secondary" />
                        Embaixadors ({ambassadors.length})
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {ambassadors.map(contact => {
                            const company = contact.company_id ? companies.get(contact.company_id) : null;
                            return (
                                <div key={contact.id} className="card border-secondary/30 bg-secondary/5">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-lg font-medium text-secondary">
                                            {contact.full_name.charAt(0)}
                                        </div>
                                        <div>
                                            <h3 className="font-semibold">{contact.full_name}</h3>
                                            {contact.role && (
                                                <p className="text-sm text-muted-foreground">{contact.role}</p>
                                            )}
                                        </div>
                                    </div>
                                    {company && (
                                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                            <Building2 size={14} />
                                            {company.name}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {contacts.length === 0 && (
                <div className="text-center py-12">
                    <Star size={48} className="mx-auto text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground">No hi ha contactes VIP ni embaixadors</p>
                </div>
            )}
        </div>
    );
}
ª5*cascade082Sfile:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/app/contacts/vip/page.tsx