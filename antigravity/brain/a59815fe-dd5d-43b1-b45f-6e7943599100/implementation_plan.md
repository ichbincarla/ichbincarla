# AYAM Labs CRM System - Implementation Plan

## Goal
Build a complete CRM and Sales Pipeline system for AYAM Labs to manage their B2B sales process for leadership + AI training workshops.

## Data Analysis Summary

### Extracted Data from Google Sheet

| Tab | Records | Mapping |
|-----|---------|---------|
| CRM | 14 contacts | → Contacts + Activities |
| Target Companies | 88 companies | → Companies |
| Key People | 16 VIPs | → Contacts (is_vip/is_ambassador) |
| Networking Calendar 2026 | 3 events | → Events |
| To Do MM | ~25 tasks | → Activities (owner=MM) |
| To Do CC | ~8 tasks | → Activities (owner=CC) |
| Opps | 4 deals | → Deals |
| Leads | 12 leads | → Deals (stage=Lead) |
| Database events & communities | 25 venues | → Events + Partnerships |
| PR & Collabs | 8 partners | → Partnerships |

---

## User Review Required

> [!IMPORTANT]
> **Tech Stack Decision**: The plan uses **Next.js + Supabase** as recommended. Supabase provides:
> - PostgreSQL database with a visual schema editor
> - Real-time subscriptions (for live pipeline updates)
> - Built-in authentication
> - Free tier sufficient for 2 users
>
> **Alternative**: If you prefer a simpler local-first approach, I can build with SQLite + React instead.

> [!WARNING]
> **Notifications**: Real-time notifications (daily/weekly reminders) require a backend service running 24/7. Options:
> 1. Use Supabase Edge Functions + cron (included in free tier for simple reminders)
> 2. Skip automated notifications initially, add later
> 3. Use email-based reminders via Resend
>
> **Recommendation**: Start without automated notifications, add them in Phase 2.

---

## Proposed Changes

### Project Structure

```
CRM_AYAM/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx            # Dashboard home
│   │   ├── pipeline/           # Kanban pipeline view
│   │   ├── companies/          # Company management
│   │   ├── contacts/           # Contact management
│   │   ├── deals/              # Deal management
│   │   ├── activities/         # Activity log
│   │   ├── events/             # Events calendar
│   │   └── api/                # API routes
│   ├── components/
│   │   ├── ui/                 # Base UI components
│   │   ├── dashboard/          # Dashboard widgets
│   │   ├── pipeline/           # Kanban components
│   │   └── forms/              # Form components
│   ├── lib/
│   │   ├── supabase.ts         # Supabase client
│   │   ├── types.ts            # TypeScript types
│   │   └── utils.ts            # Utility functions
│   └── styles/
│       └── globals.css         # AYAM brand colors
├── supabase/
│   └── migrations/             # Database migrations
├── data/
│   └── seed/                   # Initial data CSVs
└── package.json
```

---

### Database Schema

#### [NEW] supabase/migrations/001_init.sql

```sql
-- Companies
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  industry TEXT,
  hq_location TEXT,
  company_size TEXT,
  website TEXT,
  linkedin_url TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Contacts
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id),
  full_name TEXT NOT NULL,
  role TEXT,
  email TEXT,
  phone TEXT,
  linkedin_url TEXT,
  contact_type TEXT DEFAULT 'Influencer',
  is_vip BOOLEAN DEFAULT FALSE,
  is_ambassador BOOLEAN DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Deals
CREATE TABLE deals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id),
  contact_id UUID REFERENCES contacts(id),
  deal_name TEXT NOT NULL,
  deal_value_eur NUMERIC(10,2),
  deal_stage TEXT DEFAULT 'Lead',
  probability_percent INTEGER,
  expected_close_date DATE,
  source TEXT,
  source_detail TEXT,
  owner TEXT NOT NULL,
  lost_reason TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  closed_at TIMESTAMPTZ
);

-- Activities
CREATE TABLE activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  deal_id UUID REFERENCES deals(id),
  contact_id UUID REFERENCES contacts(id),
  activity_type TEXT NOT NULL,
  activity_date DATE DEFAULT CURRENT_DATE,
  summary TEXT,
  next_action TEXT,
  next_action_date DATE,
  owner TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Events
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_name TEXT NOT NULL,
  event_type TEXT,
  location TEXT,
  date_start DATE,
  date_end DATE,
  link TEXT,
  is_international BOOLEAN DEFAULT FALSE,
  notes TEXT,
  leads_generated INTEGER DEFAULT 0
);

-- Partnerships
CREATE TABLE partnerships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_name TEXT NOT NULL,
  partner_type TEXT,
  contact_name TEXT,
  contact_email TEXT,
  status TEXT DEFAULT 'Prospect',
  commission_percent NUMERIC(5,2),
  notes TEXT
);
```

---

### Core Components

#### [NEW] src/styles/globals.css
AYAM brand design system with:
- Primary: #344E5A (dark teal)
- Accent: #1BA969 (green)
- Alert: #F36C69 (coral)
- Secondary: #6AB6A1 (light green)

#### [NEW] src/components/pipeline/KanbanBoard.tsx
Drag-and-drop pipeline with columns:
Lead → Contacted → Meeting Scheduled → Meeting Done → Proposal Sent → Negotiation → Closed Won / Closed Lost

#### [NEW] src/components/dashboard/PipelineStats.tsx
Shows:
- Total pipeline value
- Weighted forecast
- Deals per owner (MM vs CC)
- Conversion rates

#### [NEW] src/components/dashboard/ActivityWidget.tsx
Shows:
- This week's activities
- Stale deals (no activity >7 days) with red alert
- Pending next actions
- Upcoming meetings

---

## Verification Plan

### Development Testing
After implementing each component, I will verify functionality by:

1. **Database Schema**
   ```bash
   # Run migration and check tables
   npx supabase db push
   npx supabase db diff
   ```

2. **UI Components**
   ```bash
   npm run dev
   # Open http://localhost:3000 and manually verify:
   # - Pipeline board loads with correct columns
   # - Drag & drop works between stages
   # - Dashboard stats calculate correctly
   ```

3. **Data Migration**
   - Import existing Google Sheet data
   - Verify record counts match expected:
     - Companies: ~88
     - Contacts: ~30
     - Deals: ~16
     - Events: ~28

### Manual Verification (User)

After build is complete, please verify:

1. **Pipeline Test**:
   - Create a new deal
   - Drag it through stages
   - Verify probability auto-updates

2. **Activity Test**:
   - Log an activity for a deal
   - Check it appears in timeline
   - Verify stale deal alerts work

3. **Data Accuracy**:
   - Spot-check 5 companies from your sheet
   - Verify all fields migrated correctly

---

## Build Order

1. **Project Setup** (Next.js + Supabase config)
2. **Design System** (CSS variables, base components)
3. **Database** (Schema + seed data)
4. **Dashboard** (Stats + activity widgets)
5. **Pipeline** (Kanban board)
6. **CRUD Pages** (Companies, Contacts, Deals)
7. **Filtered Views** (To-Do MM/CC, VIPs, Hot Deals)
8. **Import/Export** (CSV functionality)

---

## Questions for User

1. **Do you already have a Supabase account?** If not, I'll include setup instructions.
2. **Notifications**: Should I include the notification system now or defer to Phase 2?
3. **Any companies/deals I should prioritize importing first for testing?**
