�O'use client';

import { useState, useEffect } from 'react';
import { companiesStore } from '@/lib/store';
import { Company, INDUSTRIES, COMPANY_SIZES } from '@/lib/types';
import { Building2, Plus, Search, Filter, ExternalLink, MapPin, Users } from 'lucide-react';
import Link from 'next/link';

export default function CompaniesPage() {
    const [companies, setCompanies] = useState<Company[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [industryFilter, setIndustryFilter] = useState<string>('');
    const [showAddModal, setShowAddModal] = useState(false);

    useEffect(() => {
        loadCompanies();
    }, []);

    const loadCompanies = () => {
        setCompanies(companiesStore.getAll());
    };

    const filteredCompanies = companies.filter(c => {
        const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.hq_location?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesIndustry = !industryFilter || c.industry === industryFilter;
        return matchesSearch && matchesIndustry;
    });

    const handleAddCompany = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        companiesStore.create({
            name: formData.get('name') as string,
            industry: formData.get('industry') as any || null,
            hq_location: formData.get('hq_location') as string || null,
            company_size: formData.get('company_size') as any || null,
            website: formData.get('website') as string || null,
            linkedin_url: formData.get('linkedin_url') as string || null,
            notes: formData.get('notes') as string || null,
        });
        loadCompanies();
        setShowAddModal(false);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Empreses</h1>
                    <p className="text-muted-foreground mt-1">
                        {companies.length} empreses a la base de dades
                    </p>
                </div>
                <button onClick={() => setShowAddModal(true)} className="btn btn-primary">
                    <Plus size={18} />
                    Nova Empresa
                </button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input
                        type="text"
                        placeholder="Buscar per nom o ubicació..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="input pl-10"
                    />
                </div>
                <select
                    value={industryFilter}
                    onChange={(e) => setIndustryFilter(e.target.value)}
                    className="select w-full sm:w-48"
                >
                    <option value="">Totes les indústries</option>
                    {INDUSTRIES.map(i => (
                        <option key={i} value={i}>{i}</option>
                    ))}
                </select>
            </div>

            {/* Companies Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCompanies.map(company => (
                    <div key={company.id} className="card hover:border-accent transition-colors cursor-pointer">
                        <div className="flex items-start justify-between mb-3">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                <Building2 size={20} className="text-primary" />
                            </div>
                            {company.linkedin_url && (
                                <a
                                    href={company.linkedin_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1.5 hover:bg-muted rounded-lg"
                                    onClick={e => e.stopPropagation()}
                                >
                                    <ExternalLink size={14} className="text-muted-foreground" />
                                </a>
                            )}
                        </div>

                        <h3 className="font-semibold text-foreground">{company.name}</h3>

                        <div className="flex flex-wrap gap-2 mt-2">
                            {company.industry && (
                                <span className="badge badge-secondary">{company.industry}</span>
                            )}
                            {company.company_size && (
                                <span className="badge badge-secondary flex items-center gap-1">
                                    <Users size={10} />
                                    {company.company_size}
                                </span>
                            )}
                        </div>

                        {company.hq_location && (
                            <div className="flex items-center gap-1.5 text-sm text-muted-foreground mt-3">
                                <MapPin size={14} />
                                {company.hq_location}
                            </div>
                        )}

                        {company.notes && (
                            <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                                {company.notes}
                            </p>
                        )}
                    </div>
                ))}
            </div>

            {filteredCompanies.length === 0 && (
                <div className="text-center py-12">
                    <Building2 size={48} className="mx-auto text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground">No s&apos;han trobat empreses</p>
                </div>
            )}

            {/* Add Modal */}
            {showAddModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="bg-card w-full max-w-lg mx-4 rounded-xl shadow-xl p-6">
                        <h2 className="text-xl font-bold mb-4">Nova Empresa</h2>
                        <form onSubmit={handleAddCompany} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Nom *</label>
                                <input name="name" required className="input" placeholder="Nom de l'empresa" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Indústria</label>
                                    <select name="industry" className="select">
                                        <option value="">Selecciona...</option>
                                        {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Mida</label>
                                    <select name="company_size" className="select">
                                        <option value="">Selecciona...</option>
                                        {COMPANY_SIZES.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Ubicació (HQ)</label>
                                <input name="hq_location" className="input" placeholder="Barcelona, Madrid..." />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Website</label>
                                <input name="website" type="url" className="input" placeholder="https://..." />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">LinkedIn URL</label>
                                <input name="linkedin_url" type="url" className="input" placeholder="https://linkedin.com/company/..." />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Notes</label>
                                <textarea name="notes" className="input" rows={3} placeholder="Notes adicionals..." />
                            </div>
                            <div className="flex justify-end gap-3 pt-4">
                                <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-secondary">
                                    Cancel·lar
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Crear Empresa
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
�O*cascade082Pfile:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/app/companies/page.tsx