# INTRASPECT Web Application Implementation Plan

A premium, single-page web application implementing the INTRASPECT neural reconditioning system with the 90-second emotional regulation protocol.

---

## Proposed Design

### Core Features
1. **Emergency 90-Second Protocol** - Visual countdown timer with phase-based guidance (Catch → Contain → Stay → Complete → Decode)
2. **Body Sensation Mapping** - Interactive body silhouette for pinpointing sensations
3. **Nervous System State Detection** - Selection UI for Hyperarousal/Hypoarousal/Mixed states with matched interventions
4. **Guided Meditations** - Text-based meditation scripts organized by category
5. **Daily Ritual** - 3-minute check-in flow
6. **Pattern Tracker** - Local storage-based logging of triggers, sensations, and outcomes

### Design Aesthetic
- **Dark mode** with calming gradients (deep purples, soft blues)
- **Glassmorphism** effects for cards and panels
- **Smooth micro-animations** for transitions and feedback
- **Premium typography** using Inter font
- **Pulsing visual elements** during timer to create calm, rhythmic flow

---

## Proposed Changes

### [NEW] Project Structure

```
C:\Users\carla\.gemini\antigravity\scratch\intraspect\
├── index.html      # Main application
├── styles.css      # All styling
├── app.js          # Application logic
└── meditations.js  # Meditation script library
```

---

### [NEW] [index.html](file:///C:/Users/carla/.gemini/antigravity/scratch/intraspect/index.html)
- Semantic HTML5 structure
- Sections: Hero/Welcome, Emergency Button, 90-Second Timer, Body Map, State Selection, Meditations, Daily Ritual, Pattern Log

### [NEW] [styles.css](file:///C:/Users/carla/.gemini/antigravity/scratch/intraspect/styles.css)
- CSS custom properties for design tokens
- Dark mode color palette with calming gradients
- Glassmorphism card styling
- Responsive grid layout
- Timer animations and micro-interactions

### [NEW] [app.js](file:///C:/Users/carla/.gemini/antigravity/scratch/intraspect/app.js)
- 90-second timer with phase management
- State machine for user flow
- LocalStorage for pattern persistence
- Body map click handling
- Dynamic content updates based on nervous system state

### [NEW] [meditations.js](file:///C:/Users/carla/.gemini/antigravity/scratch/intraspect/meditations.js)
- All 8 meditation categories with full scripts
- State-matched intervention protocols
- Cognitive reframes library
- INTRASPECT voice responses

---

## Verification Plan

### Browser Testing
- Open in browser and test:
  - 90-second timer countdown with all 4 phases
  - Body map interaction
  - State selection and matched interventions
  - Meditation display
  - Pattern logging to localStorage

---

> [!NOTE]
> This is a client-side web application using vanilla HTML/CSS/JS. All data is stored locally in the browser - no server required.
