ÇZ'use client';

import { useState, useEffect } from 'react';
import { eventsStore } from '@/lib/store';
import { Event } from '@/lib/types';
import { Calendar, Plus, MapPin, ExternalLink, Globe, Users } from 'lucide-react';
import { format, parseISO, isPast } from 'date-fns';
import { ca } from 'date-fns/locale';

export default function EventsPage() {
    const [events, setEvents] = useState<Event[]>([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('upcoming');

    useEffect(() => {
        loadEvents();
    }, []);

    const loadEvents = () => {
        const allEvents = eventsStore.getAll();
        // Sort by date
        allEvents.sort((a, b) => {
            if (!a.date_start) return 1;
            if (!b.date_start) return -1;
            return a.date_start.localeCompare(b.date_start);
        });
        setEvents(allEvents);
    };

    const filteredEvents = events.filter(e => {
        if (filter === 'all') return true;
        if (!e.date_start) return filter === 'upcoming';
        const eventDate = parseISO(e.date_start);
        return filter === 'upcoming' ? !isPast(eventDate) : isPast(eventDate);
    });

    const handleAddEvent = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        eventsStore.create({
            event_name: formData.get('event_name') as string,
            event_type: formData.get('event_type') as string || null,
            location: formData.get('location') as string || null,
            date_start: formData.get('date_start') as string || null,
            date_end: formData.get('date_end') as string || null,
            link: formData.get('link') as string || null,
            is_international: formData.get('is_international') === 'on',
            notes: formData.get('notes') as string || null,
            leads_generated: 0,
        });
        loadEvents();
        setShowAddModal(false);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Events & Networking</h1>
                    <p className="text-muted-foreground mt-1">
                        {events.length} events Â· {events.filter(e => e.is_international).length} internacionals
                    </p>
                </div>
                <button onClick={() => setShowAddModal(true)} className="btn btn-primary">
                    <Plus size={18} />
                    Nou Event
                </button>
            </div>

            {/* Filter tabs */}
            <div className="flex gap-2">
                {(['upcoming', 'all', 'past'] as const).map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`btn ${filter === f ? 'btn-primary' : 'btn-secondary'}`}
                    >
                        {f === 'upcoming' ? 'Propers' : f === 'all' ? 'Tots' : 'Passats'}
                    </button>
                ))}
            </div>

            {/* Events list */}
            <div className="space-y-4">
                {filteredEvents.map(event => (
                    <div key={event.id} className="card flex flex-col sm:flex-row sm:items-center gap-4">
                        {/* Date block */}
                        <div className="flex-shrink-0 w-20 text-center">
                            {event.date_start ? (
                                <>
                                    <p className="text-2xl font-bold text-accent">
                                        {format(parseISO(event.date_start), 'd')}
                                    </p>
                                    <p className="text-sm text-muted-foreground uppercase">
                                        {format(parseISO(event.date_start), 'MMM', { locale: ca })}
                                    </p>
                                </>
                            ) : (
                                <p className="text-sm text-muted-foreground">TBD</p>
                            )}
                        </div>

                        {/* Event details */}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-start gap-2">
                                <h3 className="font-semibold text-foreground">{event.event_name}</h3>
                                {event.is_international && (
                                    <span className="badge badge-accent flex items-center gap-1">
                                        <Globe size={10} />
                                        Int
                                    </span>
                                )}
                            </div>

                            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                                {event.location && (
                                    <div className="flex items-center gap-1">
                                        <MapPin size={14} />
                                        {event.location}
                                    </div>
                                )}
                                {event.event_type && (
                                    <span className="badge badge-secondary">{event.event_type}</span>
                                )}
                                {event.leads_generated > 0 && (
                                    <div className="flex items-center gap-1 text-accent">
                                        <Users size={14} />
                                        {event.leads_generated} leads
                                    </div>
                                )}
                            </div>

                            {event.notes && (
                                <p className="text-sm text-muted-foreground mt-2">{event.notes}</p>
                            )}
                        </div>

                        {/* Link */}
                        {event.link && (
                            <a
                                href={event.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-ghost flex-shrink-0"
                            >
                                <ExternalLink size={16} />
                                Web
                            </a>
                        )}
                    </div>
                ))}
            </div>

            {filteredEvents.length === 0 && (
                <div className="text-center py-12">
                    <Calendar size={48} className="mx-auto text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground">No hi ha events {filter === 'upcoming' ? 'propers' : filter === 'past' ? 'passats' : ''}</p>
                </div>
            )}

            {/* Add Modal */}
            {showAddModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="bg-card w-full max-w-lg mx-4 rounded-xl shadow-xl p-6">
                        <h2 className="text-xl font-bold mb-4">Nou Event</h2>
                        <form onSubmit={handleAddEvent} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Nom de l&apos;event *</label>
                                <input name="event_name" required className="input" placeholder="HR Summit, 4YFN..." />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Tipus</label>
                                    <select name="event_type" className="select">
                                        <option value="">Selecciona...</option>
                                        <option value="Conference">Conference</option>
                                        <option value="Networking">Networking</option>
                                        <option value="Workshop">Workshop</option>
                                        <option value="Venue">Venue</option>
                                        <option value="Media">Media</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">UbicaciÃ³</label>
                                    <input name="location" className="input" placeholder="Barcelona, London..." />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Data inici</label>
                                    <input name="date_start" type="date" className="input" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Data fi</label>
                                    <input name="date_end" type="date" className="input" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Link</label>
                                <input name="link" type="url" className="input" placeholder="https://..." />
                            </div>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input name="is_international" type="checkbox" className="w-4 h-4 rounded" />
                                <Globe size={16} className="text-accent" />
                                <span className="text-sm">Event internacional</span>
                            </label>
                            <div>
                                <label className="block text-sm font-medium mb-1">Notes</label>
                                <textarea name="notes" className="input" rows={2} placeholder="Notes..." />
                            </div>
                            <div className="flex justify-end gap-3 pt-4">
                                <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-secondary">
                                    CancelÂ·lar
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Crear Event
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
ÇZ*cascade082Mfile:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/app/events/page.tsx