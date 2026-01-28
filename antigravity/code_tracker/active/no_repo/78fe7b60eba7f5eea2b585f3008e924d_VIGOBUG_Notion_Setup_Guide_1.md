�?# VIGOBUG — Notion Setup Guide

## Quick Start (5 minutes to operational)

### Step 1: Create Your VIGOBUG Workspace

1. Open Notion
2. Create a new page called **"VIGOBUG"**
3. Add an icon: 🧠 or 🔥 (your call)
4. Add a cover image (something dark, neural, or fire-themed)

---

### Step 2: Create the Daily Log Database

1. Inside your VIGOBUG page, type `/database` and select **"Database - Full page"**
2. Name it: **Daily Log**
3. Add these properties (delete the default "Tags" property):

| Property Name | Type | Options/Notes |
|--------------|------|---------------|
| Date | Date | (default, already there) |
| Sleep Quality | Number | Format: Number (1-10) |
| Feet Intensity | Number | Format: Number (0-10) |
| Wake-ups | Number | Format: Number |
| Morning State | Select | Options: `Hyper` (red), `Hypo` (blue), `Regulated` (green) |
| Triggers | Multi-select | Create as you go — e.g., "Lorenzo late", "Mom call", "Work stress" |
| Ghosts Activated | Multi-select | Options: `Surveiller` (purple), `Inferno` (red), `Silencer` (gray), `Feet` (orange) |
| Stayed? | Select | Options: `Yes` (green), `No` (red), `Partial` (yellow) |
| What I Didn't Do | Text | Short description of the action you avoided |
| Truths Swallowed | Number | Count of things you wanted to say but didn't |
| Evening State | Select | Same options as Morning State |
| Notes | Text | Any additional context |

4. Set the default view to **Calendar** (so you can see your tracking patterns)
5. Create a second view: **Table** (for data analysis)

---

### Step 3: Create the Weekly Review Database

1. Inside your VIGOBUG page, create another database: **Weekly Review**
2. Add these properties:

| Property Name | Type | Options/Notes |
|--------------|------|---------------|
| Week | Date | Use date range for the week |
| Surveiller Score | Number | Format: Percent (calculate manually: days stayed ÷ days activated) |
| Inferno Score | Number | Format: Percent |
| Silencer Score | Number | Format: Percent |
| Feet Score | Number | Format: Percent (nights with intensity <5 ÷ total nights) |
| Avg Feet Intensity | Number | Calculate from Daily Log |
| Avg Truths Swallowed | Number | Calculate from Daily Log |
| Feet-Truth Correlation | Text | Note what you observe |
| Biggest Win | Text | Your proudest moment of staying |
| Pattern Discovered | Text | New insight about your system |
| Ghost of the Week | Select | Options: Same as Ghosts Activated |

---

### Step 4: Create Your Dashboard

1. Create a new page inside VIGOBUG called **"Dashboard"**
2. Add these sections:

#### Section 1: Quick Log
- Add a **linked database** of Daily Log (inline, Table view)
- Filter to show only "This week"
- Add a template button for quick logging

#### Section 2: Extinction Map (Manual Charts)
For now, create a simple tracking table:

```
| Week | Surveiller | Inferno | Silencer | Feet |
|------|------------|---------|----------|------|
| W1   |     %      |    %    |    %     |  %   |
| W2   |     %      |    %    |    %     |  %   |
```

(Notion's native charts are limited — for real visualization, export to Google Sheets weekly and create line charts there, or use a Notion chart integration like Notion Charts or ChartBase)

#### Section 3: Current Stats
Add callout blocks with:
- 🔥 **Current Streak:** [X] days logged
- 👻 **Ghost of the Week:** [Name]
- 🦶 **Feet Trend:** [Improving/Stable/Worsening]

#### Section 4: The Anchor
Add a quote block with your closing protocol:

> "You're not doing emotional journaling. You're building nervous system armor."

---

### Step 5: Create Your Daily Template

In your Daily Log database, create a template with this structure:

**Title:** Auto-set to today's date

**Page Content:**
```
## Morning Check-In ☀️
**Time:** 
**Nervous System State:** 
**Yesterday's Unprocessed:**

---

## Evening Check-In 🌙
**Triggers Today:**

**What Happened:**

**The Lie That Activated:**

**What I Didn't Do:**

**What the Body Needed to Hear:**

---

## Feet Dialogue 🦶
Before sleep, hands on feet:
"What are you holding onto?"

**Answer:**
```

---

## Daily Usage Protocol

### Morning (within 30 min of waking)
1. Open Daily Log
2. Create new entry for today
3. Fill in: Sleep Quality, Feet Intensity, Wake-ups, Morning State
4. Note any unprocessed emotions from yesterday
5. **Time: 2-3 minutes**

### Evening (before bed)
1. Return to today's entry
2. Fill in: Triggers, Ghosts Activated, Stayed?, What I Didn't Do, Truths Swallowed, Evening State
3. Do the Feet Dialogue in the page content
4. **Time: 3-5 minutes**

### Sunday (Weekly Review)
1. Create new Weekly Review entry
2. Calculate Extinction Scores for each ghost
3. Note correlations and patterns
4. Identify Ghost of the Week
5. Write your biggest win
6. **Time: 10-15 minutes**

---

## The Insight Engine Prompts

Copy these into a "Reference" page in your VIGOBUG workspace. Use them to generate your own insights after logging:

### When You Stayed:
"[Ghost name]'s software just tried to run. I didn't execute. The pathway between '[core fear]' and 'death' just got a little weaker."

### When You Collapsed:
"The loop completed. [Ghost name] got its dopamine. This isn't failure — it's data. What did the sensation need to hear that I didn't give it?"

### Morning Feet Insight:
"Feet intensity: [X]. Yesterday I swallowed [Y] truths. My feet tried to walk me out of my own silence."

### Ghost Decoders:

**Surveiller:** "This isn't my pattern. I absorbed my mother's operating system. Her terror is not my reality."

**Inferno:** "This rage isn't about [current trigger]. It's about every time I was made to feel like my needs were an inconvenience."

**Silencer:** "I learned that clarity was dangerous. Distortion became safety. But silence is now the danger."

**Feet:** "My body is still waiting for permission to walk my own path. What am I not moving toward?"

---

## Gamification Elements (Optional)

If you want to add game mechanics:

### Streak Tracking
- Use a formula property: `dateBetween(prop("Date"), now(), "days")` to calculate streak
- Or manually track in your dashboard

### Level System
- **Level 1 (Novice):** 7 consecutive days logged
- **Level 2 (Practitioner):** 21 days + first full weekly review
- **Level 3 (Archaeologist):** 30 days + identified a new pattern
- **Level 4 (Exorcist):** Any ghost score hits 70%+
- **Level 5 (Lineage Breaker):** All ghost scores above 60% for 4 consecutive weeks

### Achievement Badges (create as emoji tags)
- 🏆 First Stay (logged first successful non-reaction)
- 🔥 Inferno Tamed (Inferno score > 50%)
- 👁️ Surveiller Silenced (3 days without checking behavior)
- 🗣️ Truth Spoken (logged a day with 0 truths swallowed)
- 🦶 Feet Whispered (feet intensity < 3 for a full week)
- 💀 Ghost Identified (first time recognizing a pattern in real-time)
- 🧬 Code Cracked (found a feet-emotion correlation)

---

## Troubleshooting

### "I forgot to log"
Don't backfill with made-up data. Just log today and note the gap. Gaps are data too — what was happening that made you avoid tracking?

### "Nothing activated today"
Log it anyway. "No ghosts" is valuable data. Note what was different about this day.

### "I can't tell which ghost it was"
Log your best guess. Multiple ghosts can activate simultaneously. If truly unclear, note "Unclear - [describe sensation]" and decode it in your weekly review.

### "The scores aren't improving"
Check your "Partial" entries — are you counting those correctly? Also: improvement isn't linear. A plateau often precedes a breakthrough. Keep logging.

### "My feet still itch"
This is a 24-year pattern. Give it 8-12 weeks of consistent tracking before expecting significant change. The correlation data is the goal first — understanding precedes healing.

---

## Remember

You're not doing this to feel better.
You're doing this to see clearly.
The data is the exorcism.
The tracking is the rewiring.
The consistency is the revolution.

---

*VIGOBUG v1.0 — Built for Carla Casas Diego*
*Neural Exorcism in Progress*
�?2@file:///c:/Users/carla/Downloads/VIGOBUG_Notion_Setup_Guide_1.md