¡(// Database types for AYAM CRM

export interface Company {
  id: string;
  name: string;
  industry: Industry | null;
  hq_location: string | null;
  company_size: CompanySize | null;
  website: string | null;
  linkedin_url: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Contact {
  id: string;
  company_id: string | null;
  full_name: string;
  role: string | null;
  email: string | null;
  phone: string | null;
  linkedin_url: string | null;
  contact_type: ContactType;
  is_vip: boolean;
  is_ambassador: boolean;
  notes: string | null;
  created_at: string;
  // Joined fields
  company?: Company;
}

export interface Deal {
  id: string;
  company_id: string | null;
  contact_id: string | null;
  deal_name: string;
  deal_value_eur: number | null;
  deal_stage: DealStage;
  probability_percent: number;
  expected_close_date: string | null;
  source: DealSource | null;
  source_detail: string | null;
  owner: Owner;
  lost_reason: LostReason | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  closed_at: string | null;
  // Joined fields
  company?: Company;
  contact?: Contact;
  activities?: Activity[];
}

export interface Activity {
  id: string;
  deal_id: string | null;
  contact_id: string | null;
  activity_type: ActivityType;
  activity_date: string;
  summary: string | null;
  next_action: string | null;
  next_action_date: string | null;
  owner: Owner;
  created_at: string;
  // Joined fields
  deal?: Deal;
  contact?: Contact;
}

export interface Event {
  id: string;
  event_name: string;
  event_type: string | null;
  location: string | null;
  date_start: string | null;
  date_end: string | null;
  link: string | null;
  is_international: boolean;
  notes: string | null;
  leads_generated: number;
}

export interface Partnership {
  id: string;
  partner_name: string;
  partner_type: PartnerType | null;
  contact_name: string | null;
  contact_email: string | null;
  status: PartnerStatus;
  commission_percent: number | null;
  notes: string | null;
}

// Enums
export type Industry = 
  | 'Retail'
  | 'Services'
  | 'Hospitality'
  | 'Energy'
  | 'Tech'
  | 'Finance'
  | 'Transport'
  | 'Gov'
  | 'Fashion'
  | 'Food'
  | 'Healthcare'
  | 'Education'
  | 'Other';

export type CompanySize = '1-50' | '51-200' | '201-500' | '500+';

export type ContactType = 'Decision Maker' | 'Champion' | 'Influencer' | 'Gatekeeper';

export type DealStage = 
  | 'Lead'
  | 'Contacted'
  | 'Meeting Scheduled'
  | 'Meeting Done'
  | 'Proposal Sent'
  | 'Negotiation'
  | 'Closed Won'
  | 'Closed Lost';

export type DealSource = 
  | 'Event'
  | 'LinkedIn'
  | 'Referral'
  | 'Cold Outreach'
  | 'Inbound'
  | 'Partner';

export type Owner = 'MM' | 'CC';

export type LostReason = 
  | 'Budget'
  | 'Timing'
  | 'Competition'
  | 'No Response'
  | 'Other';

export type ActivityType = 
  | 'Email'
  | 'Call'
  | 'Meeting'
  | 'LinkedIn'
  | 'WhatsApp'
  | 'Event Encounter'
  | 'Referral Ask';

export type PartnerType = 
  | 'Referral Partner'
  | 'Collab'
  | 'Media'
  | 'Venue'
  | 'Other';

export type PartnerStatus = 'Active' | 'Prospect' | 'Inactive';

// Stage configuration
export const DEAL_STAGES: { stage: DealStage; probability: number; color: string }[] = [
  { stage: 'Lead', probability: 10, color: 'var(--stage-lead)' },
  { stage: 'Contacted', probability: 20, color: 'var(--stage-contacted)' },
  { stage: 'Meeting Scheduled', probability: 40, color: 'var(--stage-meeting-scheduled)' },
  { stage: 'Meeting Done', probability: 50, color: 'var(--stage-meeting-done)' },
  { stage: 'Proposal Sent', probability: 60, color: 'var(--stage-proposal)' },
  { stage: 'Negotiation', probability: 80, color: 'var(--stage-negotiation)' },
  { stage: 'Closed Won', probability: 100, color: 'var(--stage-won)' },
  { stage: 'Closed Lost', probability: 0, color: 'var(--stage-lost)' },
];

export const INDUSTRIES: Industry[] = [
  'Retail', 'Services', 'Hospitality', 'Energy', 'Tech', 
  'Finance', 'Transport', 'Gov', 'Fashion', 'Food', 
  'Healthcare', 'Education', 'Other'
];

export const COMPANY_SIZES: CompanySize[] = ['1-50', '51-200', '201-500', '500+'];

export const CONTACT_TYPES: ContactType[] = ['Decision Maker', 'Champion', 'Influencer', 'Gatekeeper'];

export const DEAL_SOURCES: DealSource[] = ['Event', 'LinkedIn', 'Referral', 'Cold Outreach', 'Inbound', 'Partner'];

export const ACTIVITY_TYPES: ActivityType[] = ['Email', 'Call', 'Meeting', 'LinkedIn', 'WhatsApp', 'Event Encounter', 'Referral Ask'];

export const LOST_REASONS: LostReason[] = ['Budget', 'Timing', 'Competition', 'No Response', 'Other'];

// Helper functions
export function getProbabilityForStage(stage: DealStage): number {
  return DEAL_STAGES.find(s => s.stage === stage)?.probability ?? 0;
}

export function getStageColor(stage: DealStage): string {
  return DEAL_STAGES.find(s => s.stage === stage)?.color ?? 'var(--stage-lead)';
}
¡(*cascade082Ffile:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/lib/types.ts