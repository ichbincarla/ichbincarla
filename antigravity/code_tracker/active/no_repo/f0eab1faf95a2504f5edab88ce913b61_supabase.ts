´import { createClient } from '@supabase/supabase-js';
import type { Company, Contact, Deal, Activity, Event, Partnership } from './types';

// Supabase configuration
// For local development without Supabase, we'll use localStorage
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Only create Supabase client if we have valid credentials
export const supabase = supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

// Check if we're using Supabase or local storage
export const useSupabase = !!supabase;

// Database type definitions for Supabase
export interface Database {
    public: {
        Tables: {
            companies: {
                Row: Company;
                Insert: Omit<Company, 'id' | 'created_at' | 'updated_at'>;
                Update: Partial<Omit<Company, 'id' | 'created_at'>>;
            };
            contacts: {
                Row: Contact;
                Insert: Omit<Contact, 'id' | 'created_at'>;
                Update: Partial<Omit<Contact, 'id' | 'created_at'>>;
            };
            deals: {
                Row: Deal;
                Insert: Omit<Deal, 'id' | 'created_at' | 'updated_at'>;
                Update: Partial<Omit<Deal, 'id' | 'created_at'>>;
            };
            activities: {
                Row: Activity;
                Insert: Omit<Activity, 'id' | 'created_at'>;
                Update: Partial<Omit<Activity, 'id' | 'created_at'>>;
            };
            events: {
                Row: Event;
                Insert: Omit<Event, 'id'>;
                Update: Partial<Omit<Event, 'id'>>;
            };
            partnerships: {
                Row: Partnership;
                Insert: Omit<Partnership, 'id'>;
                Update: Partial<Omit<Partnership, 'id'>>;
            };
        };
    };
}
´*cascade082Ifile:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/lib/supabase.ts