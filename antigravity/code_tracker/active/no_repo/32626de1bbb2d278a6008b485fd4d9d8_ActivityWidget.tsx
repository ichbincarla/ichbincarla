ÐQ'use client';

import { useState, useEffect } from 'react';
import { activitiesStore, dealsStore, companiesStore, contactsStore } from '@/lib/store';
import { Activity, Deal, ACTIVITY_TYPES, ActivityType, Owner } from '@/lib/types';
import { Clock, Calendar, Phone, Mail, Users, MessageCircle, CheckCircle2, Plus } from 'lucide-react';
import { format, isToday, isTomorrow, isPast, parseISO } from 'date-fns';
import { ca } from 'date-fns/locale';

const activityIcons: Record<ActivityType, React.ReactNode> = {
    'Email': <Mail size={14} />,
    'Call': <Phone size={14} />,
    'Meeting': <Users size={14} />,
    'LinkedIn': <MessageCircle size={14} />,
    'WhatsApp': <MessageCircle size={14} />,
    'Event Encounter': <Calendar size={14} />,
    'Referral Ask': <Users size={14} />,
};

export default function ActivityWidget() {
    const [activities, setActivities] = useState<Activity[]>([]);
    const [pendingActions, setPendingActions] = useState<Activity[]>([]);
    const [recentActivities, setRecentActivities] = useState<Activity[]>([]);
    const [deals, setDeals] = useState<Map<string, Deal>>(new Map());
    const [contacts, setContacts] = useState<Map<string, string>>(new Map());

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        const allActivities = activitiesStore.getAll();
        setActivities(allActivities);

        // Build lookup maps
        const dealMap = new Map<string, Deal>();
        dealsStore.getAll().forEach(d => dealMap.set(d.id, d));
        setDeals(dealMap);

        const contactMap = new Map<string, string>();
        contactsStore.getAll().forEach(c => contactMap.set(c.id, c.full_name));
        setContacts(contactMap);

        // Pending actions (next_action_date is today or past)
        const today = new Date().toISOString().split('T')[0];
        const pending = allActivities
            .filter(a => a.next_action && a.next_action_date && a.next_action_date <= today)
            .sort((a, b) => (a.next_action_date || '').localeCompare(b.next_action_date || ''));
        setPendingActions(pending);

        // Recent activities (last 5)
        const recent = [...allActivities]
            .sort((a, b) => new Date(b.activity_date).getTime() - new Date(a.activity_date).getTime())
            .slice(0, 5);
        setRecentActivities(recent);
    };

    const getDateLabel = (dateStr: string): { label: string; urgent: boolean } => {
        const date = parseISO(dateStr);
        if (isPast(date) && !isToday(date)) {
            return { label: 'Endarrerit!', urgent: true };
        }
        if (isToday(date)) {
            return { label: 'Avui', urgent: true };
        }
        if (isTomorrow(date)) {
            return { label: 'DemÃ ', urgent: false };
        }
        return { label: format(date, 'd MMM', { locale: ca }), urgent: false };
    };

    return (
        <div className="space-y-6">
            {/* Pending Actions */}
            <div className="card">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold flex items-center gap-2">
                        <Clock size={18} className="text-alert" />
                        Accions Pendents
                    </h3>
                    <span className="badge badge-alert">{pendingActions.length}</span>
                </div>

                {pendingActions.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                        âœ“ No tens accions pendents!
                    </p>
                ) : (
                    <div className="space-y-3">
                        {pendingActions.slice(0, 5).map(activity => {
                            const deal = activity.deal_id ? deals.get(activity.deal_id) : null;
                            const { label, urgent } = activity.next_action_date
                                ? getDateLabel(activity.next_action_date)
                                : { label: '', urgent: false };

                            return (
                                <div
                                    key={activity.id}
                                    className={`p-3 rounded-lg border ${urgent ? 'border-alert/30 bg-alert/5' : 'border-border'}`}
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium truncate">
                                                {activity.next_action}
                                            </p>
                                            {deal && (
                                                <p className="text-xs text-muted-foreground mt-0.5">
                                                    {deal.deal_name}
                                                </p>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className={`text-xs font-medium ${urgent ? 'text-alert' : 'text-muted-foreground'}`}>
                                                {label}
                                            </span>
                                            <span className={`
                        w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium
                        ${activity.owner === 'MM' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}
                      `}>
                                                {activity.owner}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Recent Activity */}
            <div className="card">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">Activitat Recent</h3>
                    <button className="btn btn-ghost text-xs">
                        <Plus size={14} />
                        Nova
                    </button>
                </div>

                {recentActivities.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                        No hi ha activitat registrada
                    </p>
                ) : (
                    <div className="space-y-4">
                        {recentActivities.map(activity => {
                            const deal = activity.deal_id ? deals.get(activity.deal_id) : null;
                            const contactName = activity.contact_id ? contacts.get(activity.contact_id) : null;

                            return (
                                <div key={activity.id} className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                                        {activityIcons[activity.activity_type] || <CheckCircle2 size={14} />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs font-medium text-accent">
                                                {activity.activity_type}
                                            </span>
                                            <span className="text-xs text-muted-foreground">
                                                {format(parseISO(activity.activity_date), 'd MMM', { locale: ca })}
                                            </span>
                                        </div>
                                        <p className="text-sm text-foreground mt-0.5 line-clamp-2">
                                            {activity.summary || 'Sense detalls'}
                                        </p>
                                        {(deal || contactName) && (
                                            <p className="text-xs text-muted-foreground mt-0.5">
                                                {deal?.deal_name} {contactName && `â€¢ ${contactName}`}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* This Week's Stats */}
            <div className="card">
                <h3 className="font-semibold mb-4">Aquesta Setmana</h3>
                <div className="grid grid-cols-2 gap-4">
                    {ACTIVITY_TYPES.map(type => {
                        const weekAgo = new Date();
                        weekAgo.setDate(weekAgo.getDate() - 7);
                        const count = activities.filter(a =>
                            a.activity_type === type &&
                            new Date(a.activity_date) >= weekAgo
                        ).length;

                        if (count === 0) return null;

                        return (
                            <div key={type} className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded bg-muted flex items-center justify-center">
                                    {activityIcons[type]}
                                </div>
                                <span className="text-sm text-muted-foreground flex-1">{type}</span>
                                <span className="text-sm font-medium">{count}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
ÐQ*cascade082afile:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/components/dashboard/ActivityWidget.tsx