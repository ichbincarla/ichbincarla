í`// Local storage-based data store for CRM
// This allows the app to work without Supabase for demo/development

import { Company, Contact, Deal, Activity, Event, Partnership, getProbabilityForStage, DealStage } from './types';

const STORAGE_KEYS = {
    companies: 'ayam_crm_companies',
    contacts: 'ayam_crm_contacts',
    deals: 'ayam_crm_deals',
    activities: 'ayam_crm_activities',
    events: 'ayam_crm_events',
    partnerships: 'ayam_crm_partnerships',
};

function generateId(): string {
    return crypto.randomUUID();
}

function getFromStorage<T>(key: string): T[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

function saveToStorage<T>(key: string, data: T[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(key, JSON.stringify(data));
}

// Companies
export const companiesStore = {
    getAll: (): Company[] => getFromStorage<Company>(STORAGE_KEYS.companies),

    getById: (id: string): Company | undefined => {
        return companiesStore.getAll().find(c => c.id === id);
    },

    create: (data: Omit<Company, 'id' | 'created_at' | 'updated_at'>): Company => {
        const companies = companiesStore.getAll();
        const newCompany: Company = {
            ...data,
            id: generateId(),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        };
        companies.push(newCompany);
        saveToStorage(STORAGE_KEYS.companies, companies);
        return newCompany;
    },

    update: (id: string, data: Partial<Company>): Company | undefined => {
        const companies = companiesStore.getAll();
        const index = companies.findIndex(c => c.id === id);
        if (index === -1) return undefined;
        companies[index] = { ...companies[index], ...data, updated_at: new Date().toISOString() };
        saveToStorage(STORAGE_KEYS.companies, companies);
        return companies[index];
    },

    delete: (id: string): boolean => {
        const companies = companiesStore.getAll();
        const filtered = companies.filter(c => c.id !== id);
        if (filtered.length === companies.length) return false;
        saveToStorage(STORAGE_KEYS.companies, filtered);
        return true;
    },

    seed: (data: Company[]): void => {
        saveToStorage(STORAGE_KEYS.companies, data);
    },
};

// Contacts
export const contactsStore = {
    getAll: (): Contact[] => getFromStorage<Contact>(STORAGE_KEYS.contacts),

    getById: (id: string): Contact | undefined => {
        return contactsStore.getAll().find(c => c.id === id);
    },

    getByCompany: (companyId: string): Contact[] => {
        return contactsStore.getAll().filter(c => c.company_id === companyId);
    },

    getVIPs: (): Contact[] => {
        return contactsStore.getAll().filter(c => c.is_vip || c.is_ambassador);
    },

    create: (data: Omit<Contact, 'id' | 'created_at'>): Contact => {
        const contacts = contactsStore.getAll();
        const newContact: Contact = {
            ...data,
            id: generateId(),
            created_at: new Date().toISOString(),
        };
        contacts.push(newContact);
        saveToStorage(STORAGE_KEYS.contacts, contacts);
        return newContact;
    },

    update: (id: string, data: Partial<Contact>): Contact | undefined => {
        const contacts = contactsStore.getAll();
        const index = contacts.findIndex(c => c.id === id);
        if (index === -1) return undefined;
        contacts[index] = { ...contacts[index], ...data };
        saveToStorage(STORAGE_KEYS.contacts, contacts);
        return contacts[index];
    },

    delete: (id: string): boolean => {
        const contacts = contactsStore.getAll();
        const filtered = contacts.filter(c => c.id !== id);
        if (filtered.length === contacts.length) return false;
        saveToStorage(STORAGE_KEYS.contacts, filtered);
        return true;
    },

    seed: (data: Contact[]): void => {
        saveToStorage(STORAGE_KEYS.contacts, data);
    },
};

// Deals
export const dealsStore = {
    getAll: (): Deal[] => getFromStorage<Deal>(STORAGE_KEYS.deals),

    getById: (id: string): Deal | undefined => {
        return dealsStore.getAll().find(d => d.id === id);
    },

    getByOwner: (owner: 'MM' | 'CC'): Deal[] => {
        return dealsStore.getAll().filter(d => d.owner === owner);
    },

    getByStage: (stage: DealStage): Deal[] => {
        return dealsStore.getAll().filter(d => d.deal_stage === stage);
    },

    getHotDeals: (): Deal[] => {
        return dealsStore.getAll().filter(d =>
            d.deal_stage === 'Proposal Sent' || d.deal_stage === 'Negotiation'
        );
    },

    create: (data: Omit<Deal, 'id' | 'created_at' | 'updated_at' | 'probability_percent'>): Deal => {
        const deals = dealsStore.getAll();
        const newDeal: Deal = {
            ...data,
            id: generateId(),
            probability_percent: getProbabilityForStage(data.deal_stage),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        };
        deals.push(newDeal);
        saveToStorage(STORAGE_KEYS.deals, deals);
        return newDeal;
    },

    update: (id: string, data: Partial<Deal>): Deal | undefined => {
        const deals = dealsStore.getAll();
        const index = deals.findIndex(d => d.id === id);
        if (index === -1) return undefined;

        // Auto-update probability if stage changes
        if (data.deal_stage) {
            data.probability_percent = getProbabilityForStage(data.deal_stage);
        }

        // Set closed_at if closing the deal
        if (data.deal_stage === 'Closed Won' || data.deal_stage === 'Closed Lost') {
            data.closed_at = new Date().toISOString();
        }

        deals[index] = { ...deals[index], ...data, updated_at: new Date().toISOString() };
        saveToStorage(STORAGE_KEYS.deals, deals);
        return deals[index];
    },

    delete: (id: string): boolean => {
        const deals = dealsStore.getAll();
        const filtered = deals.filter(d => d.id !== id);
        if (filtered.length === deals.length) return false;
        saveToStorage(STORAGE_KEYS.deals, filtered);
        return true;
    },

    seed: (data: Deal[]): void => {
        saveToStorage(STORAGE_KEYS.deals, data);
    },
};

// Activities
export const activitiesStore = {
    getAll: (): Activity[] => getFromStorage<Activity>(STORAGE_KEYS.activities),

    getByDeal: (dealId: string): Activity[] => {
        return activitiesStore.getAll().filter(a => a.deal_id === dealId);
    },

    getByContact: (contactId: string): Activity[] => {
        return activitiesStore.getAll().filter(a => a.contact_id === contactId);
    },

    getByOwner: (owner: 'MM' | 'CC'): Activity[] => {
        return activitiesStore.getAll().filter(a => a.owner === owner);
    },

    getPending: (): Activity[] => {
        const today = new Date().toISOString().split('T')[0];
        return activitiesStore.getAll().filter(a =>
            a.next_action_date && a.next_action_date <= today
        ).sort((a, b) => (a.next_action_date || '').localeCompare(b.next_action_date || ''));
    },

    create: (data: Omit<Activity, 'id' | 'created_at'>): Activity => {
        const activities = activitiesStore.getAll();
        const newActivity: Activity = {
            ...data,
            id: generateId(),
            created_at: new Date().toISOString(),
        };
        activities.push(newActivity);
        saveToStorage(STORAGE_KEYS.activities, activities);
        return newActivity;
    },

    update: (id: string, data: Partial<Activity>): Activity | undefined => {
        const activities = activitiesStore.getAll();
        const index = activities.findIndex(a => a.id === id);
        if (index === -1) return undefined;
        activities[index] = { ...activities[index], ...data };
        saveToStorage(STORAGE_KEYS.activities, activities);
        return activities[index];
    },

    delete: (id: string): boolean => {
        const activities = activitiesStore.getAll();
        const filtered = activities.filter(a => a.id !== id);
        if (filtered.length === activities.length) return false;
        saveToStorage(STORAGE_KEYS.activities, filtered);
        return true;
    },

    seed: (data: Activity[]): void => {
        saveToStorage(STORAGE_KEYS.activities, data);
    },
};

// Events
export const eventsStore = {
    getAll: (): Event[] => getFromStorage<Event>(STORAGE_KEYS.events),

    getById: (id: string): Event | undefined => {
        return eventsStore.getAll().find(e => e.id === id);
    },

    getUpcoming: (): Event[] => {
        const today = new Date().toISOString().split('T')[0];
        return eventsStore.getAll()
            .filter(e => e.date_start && e.date_start >= today)
            .sort((a, b) => (a.date_start || '').localeCompare(b.date_start || ''));
    },

    create: (data: Omit<Event, 'id'>): Event => {
        const events = eventsStore.getAll();
        const newEvent: Event = {
            ...data,
            id: generateId(),
        };
        events.push(newEvent);
        saveToStorage(STORAGE_KEYS.events, events);
        return newEvent;
    },

    update: (id: string, data: Partial<Event>): Event | undefined => {
        const events = eventsStore.getAll();
        const index = events.findIndex(e => e.id === id);
        if (index === -1) return undefined;
        events[index] = { ...events[index], ...data };
        saveToStorage(STORAGE_KEYS.events, events);
        return events[index];
    },

    delete: (id: string): boolean => {
        const events = eventsStore.getAll();
        const filtered = events.filter(e => e.id !== id);
        if (filtered.length === events.length) return false;
        saveToStorage(STORAGE_KEYS.events, filtered);
        return true;
    },

    seed: (data: Event[]): void => {
        saveToStorage(STORAGE_KEYS.events, data);
    },
};

// Partnerships
export const partnershipsStore = {
    getAll: (): Partnership[] => getFromStorage<Partnership>(STORAGE_KEYS.partnerships),

    getById: (id: string): Partnership | undefined => {
        return partnershipsStore.getAll().find(p => p.id === id);
    },

    getActive: (): Partnership[] => {
        return partnershipsStore.getAll().filter(p => p.status === 'Active');
    },

    create: (data: Omit<Partnership, 'id'>): Partnership => {
        const partnerships = partnershipsStore.getAll();
        const newPartnership: Partnership = {
            ...data,
            id: generateId(),
        };
        partnerships.push(newPartnership);
        saveToStorage(STORAGE_KEYS.partnerships, partnerships);
        return newPartnership;
    },

    update: (id: string, data: Partial<Partnership>): Partnership | undefined => {
        const partnerships = partnershipsStore.getAll();
        const index = partnerships.findIndex(p => p.id === id);
        if (index === -1) return undefined;
        partnerships[index] = { ...partnerships[index], ...data };
        saveToStorage(STORAGE_KEYS.partnerships, partnerships);
        return partnerships[index];
    },

    delete: (id: string): boolean => {
        const partnerships = partnershipsStore.getAll();
        const filtered = partnerships.filter(p => p.id !== id);
        if (filtered.length === partnerships.length) return false;
        saveToStorage(STORAGE_KEYS.partnerships, filtered);
        return true;
    },

    seed: (data: Partnership[]): void => {
        saveToStorage(STORAGE_KEYS.partnerships, data);
    },
};

// Clear all data
export function clearAllData(): void {
    Object.values(STORAGE_KEYS).forEach(key => {
        if (typeof window !== 'undefined') {
            localStorage.removeItem(key);
        }
    });
}

// Check if data exists
export function hasData(): boolean {
    return companiesStore.getAll().length > 0 || dealsStore.getAll().length > 0;
}
í`*cascade082Ffile:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/lib/store.ts