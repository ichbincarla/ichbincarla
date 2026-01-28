// ==========================================
// INTRASPECT - Main Application Logic
// ==========================================

// State
const state = {
    currentSection: 'home',
    timerRunning: false,
    timerValue: 90,
    timerInterval: null,
    currentPhase: 'catch',
    selectedBodyArea: null,
    selectedSensation: null,
    currentMeditation: null,
    meditationPlaying: false,
    meditationInterval: null,
    ritualActive: false,
    ritualStep: 1,
    ritualInterval: null,
    mantraIndex: 0,
    patterns: JSON.parse(localStorage.getItem('intraspect_patterns') || '[]'),
    stats: JSON.parse(localStorage.getItem('intraspect_stats') || '{"totalStays":0,"currentStreak":0,"lastDate":null,"durations":[]}')
};

// DOM Elements
const elements = {
    // Navigation
    navBtns: document.querySelectorAll('.nav-btn'),
    sections: document.querySelectorAll('.section'),

    // Home
    triggerBtn: document.getElementById('triggerBtn'),
    totalStays: document.getElementById('totalStays'),
    currentStreak: document.getElementById('currentStreak'),
    avgDuration: document.getElementById('avgDuration'),
    mantraCarousel: document.getElementById('mantraCarousel'),

    // Protocol Modal
    protocolModal: document.getElementById('protocolModal'),
    timerProgress: document.getElementById('timerProgress'),
    timerValue: document.getElementById('timerValue'),
    phaseDots: document.querySelectorAll('.phase-dot'),
    phaseName: document.getElementById('phaseName'),
    guidanceText: document.getElementById('guidanceText'),
    bodyMapContainer: document.getElementById('bodyMapContainer'),
    bodyParts: document.querySelectorAll('.body-part'),
    selectedArea: document.getElementById('selectedArea'),
    sensationOptions: document.getElementById('sensationOptions'),
    sensationBtns: document.querySelectorAll('.sensation-btn'),
    interventionTools: document.getElementById('interventionTools'),
    toolBtns: document.querySelectorAll('.tool-btn'),
    cancelProtocol: document.getElementById('cancelProtocol'),
    startTimer: document.getElementById('startTimer'),

    // Tool Modal
    toolModal: document.getElementById('toolModal'),
    toolTitle: document.getElementById('toolTitle'),
    toolInstruction: document.getElementById('toolInstruction'),
    closeToolModal: document.getElementById('closeToolModal'),

    // Decode Modal
    decodeModal: document.getElementById('decodeModal'),
    decodeAge: document.getElementById('decodeAge'),
    decodeSafe: document.getElementById('decodeSafe'),
    skipDecode: document.getElementById('skipDecode'),
    saveDecode: document.getElementById('saveDecode'),

    // Meditations
    meditationCards: document.querySelectorAll('.meditation-card'),
    meditationModal: document.getElementById('meditationModal'),
    medCategory: document.getElementById('medCategory'),
    medTitle: document.getElementById('medTitle'),
    medTime: document.getElementById('medTime'),
    meditationScript: document.getElementById('meditationScript'),
    medProgress: document.getElementById('medProgress'),
    medProgressTime: document.getElementById('medProgressTime'),
    closeMeditation: document.getElementById('closeMeditation'),
    playMeditation: document.getElementById('playMeditation'),
    playIcon: document.getElementById('playIcon'),

    // Patterns
    weeklyTriggers: document.getElementById('weeklyTriggers'),
    successRate: document.getElementById('successRate'),
    topTrigger: document.getElementById('topTrigger'),
    patternLog: document.getElementById('patternLog'),

    // Ritual
    ritualTime: document.getElementById('ritualTime'),
    ritualSteps: document.querySelectorAll('.ritual-step'),
    ritualEmotion: document.getElementById('ritualEmotion'),
    stateBtns: document.querySelectorAll('.state-btn'),
    ritualIntention: document.getElementById('ritualIntention'),
    startRitual: document.getElementById('startRitual')
};

// Initialize
function init() {
    setupNavigation();
    setupTriggerButton();
    setupProtocolModal();
    setupMeditations();
    setupPatterns();
    setupRitual();
    startMantraCarousel();
    updateStats();
}

// Navigation
function setupNavigation() {
    elements.navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.dataset.section;
            showSection(section);
        });
    });
}

function showSection(sectionId) {
    elements.navBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.section === sectionId);
    });

    elements.sections.forEach(section => {
        section.classList.toggle('active', section.id === sectionId);
    });

    state.currentSection = sectionId;
}

// Trigger Button
function setupTriggerButton() {
    elements.triggerBtn.addEventListener('click', () => {
        openProtocolModal();
    });
}

// Protocol Modal
function setupProtocolModal() {
    elements.cancelProtocol.addEventListener('click', closeProtocolModal);
    elements.startTimer.addEventListener('click', startProtocol);

    // Body parts
    elements.bodyParts.forEach(part => {
        part.addEventListener('click', () => selectBodyArea(part));
    });

    // Sensation buttons
    elements.sensationBtns.forEach(btn => {
        btn.addEventListener('click', () => selectSensation(btn));
    });

    // Tool buttons
    elements.toolBtns.forEach(btn => {
        btn.addEventListener('click', () => showToolInstruction(btn.dataset.tool));
    });

    // Tool modal
    elements.closeToolModal.addEventListener('click', () => {
        elements.toolModal.classList.remove('active');
    });

    // Decode modal
    elements.skipDecode.addEventListener('click', () => {
        savePattern(false);
        closeDecodeModal();
    });

    elements.saveDecode.addEventListener('click', () => {
        savePattern(true);
        closeDecodeModal();
    });
}

function openProtocolModal() {
    resetProtocol();
    elements.protocolModal.classList.add('active');
}

function closeProtocolModal() {
    if (state.timerInterval) {
        clearInterval(state.timerInterval);
    }
    elements.protocolModal.classList.remove('active');
    resetProtocol();
}

function resetProtocol() {
    state.timerValue = 90;
    state.timerRunning = false;
    state.currentPhase = 'catch';
    state.selectedBodyArea = null;
    state.selectedSensation = null;

    elements.timerValue.textContent = '90';
    elements.timerProgress.style.strokeDashoffset = '0';
    elements.phaseDots.forEach(dot => {
        dot.classList.remove('active', 'completed');
    });
    elements.phaseDots[0].classList.add('active');
    elements.phaseName.textContent = PHASE_GUIDANCE.catch.name;
    elements.guidanceText.textContent = PHASE_GUIDANCE.catch.text;
    elements.bodyMapContainer.classList.remove('hidden');
    elements.sensationOptions.classList.add('hidden');
    elements.interventionTools.classList.add('hidden');
    elements.startTimer.textContent = 'Begin 90 Seconds';
    elements.startTimer.disabled = false;

    elements.bodyParts.forEach(part => part.classList.remove('selected'));
    elements.sensationBtns.forEach(btn => btn.classList.remove('selected'));
}

function selectBodyArea(part) {
    elements.bodyParts.forEach(p => p.classList.remove('selected'));
    part.classList.add('selected');

    state.selectedBodyArea = part.dataset.area;
    elements.selectedArea.textContent = BODY_AREAS[state.selectedBodyArea];

    elements.sensationOptions.classList.remove('hidden');
}

function selectSensation(btn) {
    elements.sensationBtns.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    state.selectedSensation = btn.dataset.sensation;
}

function startProtocol() {
    if (state.timerRunning) return;

    state.timerRunning = true;
    elements.startTimer.textContent = 'In Progress...';
    elements.startTimer.disabled = true;
    elements.interventionTools.classList.remove('hidden');

    const circumference = 2 * Math.PI * 54;
    let elapsed = 0;

    state.timerInterval = setInterval(() => {
        elapsed++;
        state.timerValue = 90 - elapsed;

        elements.timerValue.textContent = state.timerValue;

        // Update progress ring
        const progress = elapsed / 90;
        elements.timerProgress.style.strokeDashoffset = circumference * progress;

        // Update phase
        updatePhase(elapsed);

        if (elapsed >= 90) {
            clearInterval(state.timerInterval);
            completeProtocol();
        }
    }, 1000);
}

function updatePhase(elapsed) {
    let newPhase;
    let phaseIndex;

    if (elapsed <= 10) {
        newPhase = 'catch';
        phaseIndex = 0;
    } else if (elapsed <= 30) {
        newPhase = 'contain';
        phaseIndex = 1;
    } else if (elapsed <= 70) {
        newPhase = 'stay';
        phaseIndex = 2;
    } else {
        newPhase = 'complete';
        phaseIndex = 3;
    }

    if (newPhase !== state.currentPhase) {
        state.currentPhase = newPhase;

        // Update phase dots
        elements.phaseDots.forEach((dot, i) => {
            dot.classList.remove('active');
            if (i < phaseIndex) {
                dot.classList.add('completed');
            } else if (i === phaseIndex) {
                dot.classList.add('active');
            }
        });

        // Update guidance
        elements.phaseName.textContent = PHASE_GUIDANCE[newPhase].name;
        elements.guidanceText.textContent = PHASE_GUIDANCE[newPhase].text;

        // Add time remaining context
        if (newPhase === 'stay') {
            elements.guidanceText.textContent += ` ${state.timerValue} seconds left.`;
        }
    }
}

function completeProtocol() {
    state.timerRunning = false;
    elements.protocolModal.classList.remove('active');

    // Open decode modal
    elements.decodeModal.classList.add('active');
}

function closeDecodeModal() {
    elements.decodeModal.classList.remove('active');
    elements.decodeAge.value = '';
    elements.decodeSafe.value = '';
}

function showToolInstruction(tool) {
    const instruction = TOOL_INSTRUCTIONS[tool];
    if (!instruction) return;

    elements.toolTitle.textContent = instruction.title;
    elements.toolInstruction.textContent = instruction.instruction;
    elements.toolModal.classList.add('active');
}

function savePattern(withDecode) {
    const pattern = {
        date: new Date().toISOString(),
        bodyArea: state.selectedBodyArea,
        sensation: state.selectedSensation,
        duration: 90,
        completed: true
    };

    if (withDecode) {
        pattern.ageReflection = elements.decodeAge.value;
        pattern.safeResponse = elements.decodeSafe.value;
    }

    state.patterns.unshift(pattern);
    localStorage.setItem('intraspect_patterns', JSON.stringify(state.patterns));

    // Update stats
    state.stats.totalStays++;
    state.stats.durations.push(90);

    const today = new Date().toDateString();
    if (state.stats.lastDate === today) {
        // Same day
    } else if (state.stats.lastDate === new Date(Date.now() - 86400000).toDateString()) {
        // Consecutive day
        state.stats.currentStreak++;
    } else {
        // Streak broken
        state.stats.currentStreak = 1;
    }
    state.stats.lastDate = today;

    localStorage.setItem('intraspect_stats', JSON.stringify(state.stats));
    updateStats();
    renderPatternLog();
}

// Stats
function updateStats() {
    elements.totalStays.textContent = state.stats.totalStays;
    elements.currentStreak.textContent = state.stats.currentStreak;

    if (state.stats.durations.length > 0) {
        const avg = Math.round(state.stats.durations.reduce((a, b) => a + b, 0) / state.stats.durations.length);
        elements.avgDuration.textContent = avg + 's';
    }
}

// Meditations
function setupMeditations() {
    elements.meditationCards.forEach(card => {
        card.addEventListener('click', () => {
            const type = card.dataset.meditation;
            openMeditation(type);
        });
    });

    elements.closeMeditation.addEventListener('click', closeMeditation);
    elements.playMeditation.addEventListener('click', toggleMeditation);
}

function openMeditation(type) {
    const meditation = MEDITATIONS[type];
    if (!meditation) return;

    state.currentMeditation = meditation;
    state.meditationPlaying = false;

    elements.medCategory.textContent = meditation.category;
    elements.medTitle.textContent = meditation.title;
    elements.medTime.textContent = `${meditation.duration} minutes`;

    // Render script
    elements.meditationScript.innerHTML = meditation.sections.map(section => `
        <div class="script-section">
            <div class="script-time">${section.time}</div>
            <div class="script-text">${section.text}</div>
        </div>
    `).join('');

    elements.medProgress.style.width = '0%';
    elements.medProgressTime.textContent = `0:00 / ${meditation.duration}:00`;
    elements.playIcon.textContent = '▶';
    elements.playMeditation.innerHTML = '<span id="playIcon">▶</span> Start';

    elements.meditationModal.classList.add('active');
}

function closeMeditation() {
    if (state.meditationInterval) {
        clearInterval(state.meditationInterval);
    }
    state.meditationPlaying = false;
    elements.meditationModal.classList.remove('active');
}

function toggleMeditation() {
    if (state.meditationPlaying) {
        clearInterval(state.meditationInterval);
        state.meditationPlaying = false;
        elements.playMeditation.innerHTML = '<span id="playIcon">▶</span> Resume';
    } else {
        state.meditationPlaying = true;
        elements.playMeditation.innerHTML = '<span id="playIcon">⏸</span> Pause';

        let elapsed = 0;
        const totalSeconds = state.currentMeditation.duration * 60;

        state.meditationInterval = setInterval(() => {
            elapsed++;
            const progress = (elapsed / totalSeconds) * 100;
            elements.medProgress.style.width = progress + '%';

            const mins = Math.floor(elapsed / 60);
            const secs = elapsed % 60;
            elements.medProgressTime.textContent =
                `${mins}:${secs.toString().padStart(2, '0')} / ${state.currentMeditation.duration}:00`;

            if (elapsed >= totalSeconds) {
                clearInterval(state.meditationInterval);
                state.meditationPlaying = false;
                elements.playMeditation.innerHTML = '<span id="playIcon">✓</span> Complete';
            }
        }, 1000);
    }
}

// Patterns
function setupPatterns() {
    renderPatternLog();
    updatePatternSummary();
}

function renderPatternLog() {
    if (state.patterns.length === 0) {
        elements.patternLog.innerHTML = '<p class="empty-state">No patterns logged yet. Use the 90-second protocol to start tracking.</p>';
        return;
    }

    elements.patternLog.innerHTML = state.patterns.slice(0, 10).map(pattern => {
        const date = new Date(pattern.date);
        const dateStr = date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        return `
            <div class="log-entry">
                <div class="log-date">${dateStr}</div>
                <div class="log-trigger">${BODY_AREAS[pattern.bodyArea] || 'Unknown area'}</div>
                <div class="log-details">Sensation: ${pattern.sensation || 'Not specified'} · Stayed for ${pattern.duration}s</div>
            </div>
        `;
    }).join('');
}

function updatePatternSummary() {
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const weekPatterns = state.patterns.filter(p => new Date(p.date) > weekAgo);

    elements.weeklyTriggers.textContent = weekPatterns.length;

    if (weekPatterns.length > 0) {
        const completed = weekPatterns.filter(p => p.completed).length;
        elements.successRate.textContent = Math.round((completed / weekPatterns.length) * 100) + '%';

        // Find most common body area
        const areaCounts = {};
        weekPatterns.forEach(p => {
            if (p.bodyArea) {
                areaCounts[p.bodyArea] = (areaCounts[p.bodyArea] || 0) + 1;
            }
        });

        const topArea = Object.entries(areaCounts).sort((a, b) => b[1] - a[1])[0];
        if (topArea) {
            elements.topTrigger.textContent = BODY_AREAS[topArea[0]]?.split(' ')[0] || '—';
        }
    }
}

// Ritual
function setupRitual() {
    elements.stateBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            elements.stateBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
        });
    });

    elements.startRitual.addEventListener('click', startRitual);
}

function startRitual() {
    if (state.ritualActive) return;

    state.ritualActive = true;
    state.ritualStep = 1;
    let timeLeft = 180; // 3 minutes

    elements.startRitual.textContent = 'In Progress...';
    elements.startRitual.disabled = true;

    state.ritualInterval = setInterval(() => {
        timeLeft--;

        const mins = Math.floor(timeLeft / 60);
        const secs = timeLeft % 60;
        elements.ritualTime.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;

        // Update active step
        if (timeLeft <= 120 && state.ritualStep === 1) {
            state.ritualStep = 2;
            updateRitualStep();
        } else if (timeLeft <= 60 && state.ritualStep === 2) {
            state.ritualStep = 3;
            updateRitualStep();
        }

        if (timeLeft <= 0) {
            clearInterval(state.ritualInterval);
            completeRitual();
        }
    }, 1000);
}

function updateRitualStep() {
    elements.ritualSteps.forEach((step, i) => {
        step.classList.toggle('active', i + 1 === state.ritualStep);
    });
}

function completeRitual() {
    state.ritualActive = false;
    elements.startRitual.textContent = 'Ritual Complete ✓';

    setTimeout(() => {
        elements.startRitual.textContent = 'Begin Ritual';
        elements.startRitual.disabled = false;
        elements.ritualTime.textContent = '3:00';
        state.ritualStep = 1;
        updateRitualStep();
    }, 3000);
}

// Mantra Carousel
function startMantraCarousel() {
    setInterval(() => {
        state.mantraIndex = (state.mantraIndex + 1) % MANTRAS.length;

        const mantra = elements.mantraCarousel.querySelector('.mantra');
        mantra.classList.remove('active');

        setTimeout(() => {
            mantra.textContent = `"${MANTRAS[state.mantraIndex]}"`;
            mantra.classList.add('active');
        }, 300);
    }, 8000);
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', init);
