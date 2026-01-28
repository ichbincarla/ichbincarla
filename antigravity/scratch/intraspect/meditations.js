// ==========================================
// INTRASPECT - Meditation Scripts Library
// ==========================================

const MEDITATIONS = {
    emergency: {
        title: "Emergency Discharge",
        category: "Crisis Intervention",
        duration: 3,
        sections: [
            {
                time: "0:00 - 0:30",
                text: "You're here. That's already a win. Your nervous system is activated, but you are safe. We're going to ride this wave together. Start with a physiological sigh: two quick inhales through the nose, one long exhale. Again."
            },
            {
                time: "0:30 - 1:00",
                text: "Cross your arms. Tap alternately on each shoulder. Left, right, left, right. Don't think. Just tap. Your brain is processing."
            },
            {
                time: "1:00 - 1:30",
                text: "Keep tapping. Notice where you feel the activation in your body. Just notice. Don't change it. Don't fix it. Just see it."
            },
            {
                time: "1:30 - 2:00",
                text: "The chemicals in your body are metabolizing. You're over halfway through. Keep breathing. The wave is cresting."
            },
            {
                time: "2:00 - 2:30",
                text: "Slow the tapping. Take a breath. Feel your feet on the ground. You survived this moment without acting on the old pattern."
            },
            {
                time: "2:30 - 3:00",
                text: "Hand on your chest. Say to yourself: 'I am safe. This feeling is not the truth about my life.' You did it. The wave has passed."
            }
        ]
    },
    
    abandonment: {
        title: "Abandonment Spiral",
        category: "Attachment Wounds",
        duration: 7,
        sections: [
            {
                time: "0:00 - 1:00",
                text: "The void you're feeling is not about right now. It's an old emptiness — one that learned to scream for connection a long time ago. Let's go meet the part of you that carries this."
            },
            {
                time: "1:00 - 2:30",
                text: "Imagine you can see a younger version of yourself. Maybe 5, 6, 7 years old. This is the part that learned that love could disappear. That they had to earn presence. That they were alone in a fundamental way."
            },
            {
                time: "2:30 - 4:00",
                text: "What does this child need to hear? Maybe: 'I see you. I'm not leaving. You didn't do anything wrong. You are worthy of staying for.' Say it to them now."
            },
            {
                time: "4:00 - 5:30",
                text: "Now feel your adult body. Your adult hands. You are no longer that child. But you can be the adult who never leaves them. Place your hand where the child lives in your body."
            },
            {
                time: "5:30 - 7:00",
                text: "The void is not real. It's a memory. And you don't have to live there anymore. You can visit, but you don't have to stay. The child doesn't need to be abandoned again — not even by you."
            }
        ]
    },
    
    shame: {
        title: "Shame Collapse",
        category: "Identity Wounds",
        duration: 5,
        sections: [
            {
                time: "0:00 - 1:00",
                text: "Shame says you ARE the mistake. But shame is a lie. You MADE a choice from a wounded place. That's different. Let's separate you from the shame."
            },
            {
                time: "1:00 - 2:00",
                text: "There's a part of you collapsing right now. And there's a part watching the collapse. You are the watcher. Ask the collapsed part: 'What are you afraid everyone will see?'"
            },
            {
                time: "2:00 - 3:00",
                text: "Listen. Whatever comes up — it's information. The shame is trying to protect you from something. What is it?"
            },
            {
                time: "3:00 - 4:00",
                text: "The thing you're most ashamed of? It was a survival adaptation. It made sense at the time. It was the best you could do with the resources you had."
            },
            {
                time: "4:00 - 5:00",
                text: "You are not the wound. You are the one healing it. The shame can soften now. You don't need to be perfect to be worthy of love. You just need to be here."
            }
        ]
    },
    
    hypervigilant: {
        title: "Hypervigilant State",
        category: "Nervous System Reset",
        duration: 10,
        sections: [
            {
                time: "0:00 - 1:30",
                text: "Your nervous system has been on guard duty for a long time. It doesn't know it's safe to rest. We're going to teach it. First, just notice: where are you scanning for danger right now?"
            },
            {
                time: "1:30 - 3:00",
                text: "Hum for me. A low, soft hum. This vibrates your vagus nerve and signals safety to your brainstem. Keep humming. Feel the vibration in your chest."
            },
            {
                time: "3:00 - 5:00",
                text: "Starting with your feet... notice any tension. Invite it to soften — don't force it. Move up through ankles, calves, knees. Just noticing. Just inviting."
            },
            {
                time: "5:00 - 7:00",
                text: "Continue up through your thighs, hips, belly. Your solar plexus — the place that holds the watchfulness. Breathe into it. Exhale: 'It's okay to rest.'"
            },
            {
                time: "7:00 - 8:30",
                text: "Your chest. Your shoulders. The muscles around your eyes. These are the watchers. Tell them: 'I see you working. Thank you. You can rest now.'"
            },
            {
                time: "8:30 - 10:00",
                text: "Your body can rest now. Not because there's no danger in the world — but because you are capable of handling whatever comes. The vigilance served you. But you can put it down for now."
            }
        ]
    },
    
    dissociated: {
        title: "Dissociated/Numb",
        category: "Grounding",
        duration: 6,
        sections: [
            {
                time: "0:00 - 1:00",
                text: "You went somewhere safe when it was too much. That was smart. And now we're going to gently come back. No rush. No force."
            },
            {
                time: "1:00 - 2:00",
                text: "Feel your hands. Press your fingertips together. Notice the pressure. You have a body. You are here."
            },
            {
                time: "2:00 - 3:30",
                text: "Look around slowly. Let your eyes land on something with color. Something with texture. Your nervous system is orienting to NOW. Name what you see."
            },
            {
                time: "3:30 - 4:30",
                text: "Feel your feet on the ground. Push down slightly. Feel the earth beneath you. You're not floating — you're held."
            },
            {
                time: "4:30 - 6:00",
                text: "Welcome back. You didn't disappear. You were protecting yourself. And now you can be here again. Take one more look around. You're here. This is now."
            }
        ]
    },
    
    grief: {
        title: "Post-Rupture Grief",
        category: "Loss & Endings",
        duration: 12,
        sections: [
            {
                time: "0:00 - 2:00",
                text: "Grief can't be hacked. It has its own timeline. But you can metabolize it — in waves, not all at once. Let's be with what's here."
            },
            {
                time: "2:00 - 4:00",
                text: "Let the sadness come. Don't push it down. Don't perform it either. Just let it move through you like weather. You don't have to do anything with it."
            },
            {
                time: "4:00 - 6:00",
                text: "When it gets too intense, zoom out. Feel the edges of your body. Notice the room around you. Then zoom back in. You're building capacity to hold more."
            },
            {
                time: "6:00 - 8:00",
                text: "What did this person or situation give you that you valued? Let yourself acknowledge that. It mattered. It still matters."
            },
            {
                time: "8:00 - 10:00",
                text: "The grief is a measure of the love. They're not separate. You're not grieving nothing — you're grieving something real. That's not weakness. That's being alive."
            },
            {
                time: "10:00 - 12:00",
                text: "Grief is love with nowhere to go. It will transform — not disappear. And you will carry it differently in time. For now, just let it be what it is."
            }
        ]
    },
    
    somatic: {
        title: "Night Activation",
        category: "Body Symptoms",
        duration: 8,
        sections: [
            {
                time: "0:00 - 1:30",
                text: "Your body is speaking. The symptom isn't random — it's a message from your nervous system. Let's listen."
            },
            {
                time: "1:30 - 3:00",
                text: "Place your attention on the sensation. Not to fix it — to witness it. Ask: 'What are you trying to tell me? What do you need me to know?'"
            },
            {
                time: "3:00 - 4:30",
                text: "Apply firm pressure to the area — not to make it stop, but to acknowledge it. 'I feel you. I'm not leaving. I'm here.'"
            },
            {
                time: "4:30 - 6:00",
                text: "What emotion lives here? Sometimes the body holds what the mind won't face. Is there something you've been avoiding feeling?"
            },
            {
                time: "6:00 - 8:00",
                text: "Your body doesn't need you to solve it. It needs you to stay with it. That's how safety gets built. Breathe into the sensation. Let it know you're not leaving."
            }
        ]
    },
    
    sleep: {
        title: "Pre-Sleep Reset",
        category: "End of Day",
        duration: 10,
        sections: [
            {
                time: "0:00 - 2:00",
                text: "Before you sleep, let's complete what the day left unfinished in your nervous system. Take a breath. Let your body start to settle."
            },
            {
                time: "2:00 - 4:00",
                text: "Scan your body. Where is there still activation? Acknowledge it: 'I see you. We'll process this. But not tonight.'"
            },
            {
                time: "4:00 - 6:00",
                text: "Name three moments today where you were okay. Even briefly. Your nervous system needs proof that safety exists."
            },
            {
                time: "6:00 - 8:00",
                text: "Is there anything you're carrying into sleep that isn't yours? Someone else's energy? An interaction that stuck? You can put it down now."
            },
            {
                time: "8:00 - 10:00",
                text: "Your dreams will do some of the processing. Let them. Your only job now is to rest. Your body knows how to heal. Trust it."
            }
        ]
    }
};

// Tool instructions
const TOOL_INSTRUCTIONS = {
    sigh: {
        title: "Physiological Sigh",
        instruction: "Take two quick inhales through your nose — short, short — then one long exhale through your mouth.\n\nThis is the fastest way to activate your vagal brake. Your heart rate will start to drop in about 20 seconds.\n\nDo it three times now."
    },
    tap: {
        title: "Bilateral Tapping",
        instruction: "Cross your arms over your chest. Tap alternately on each shoulder — left, right, left, right.\n\nThis mimics REM sleep processing and helps your brain integrate the activation.\n\nContinue for 30 seconds. Don't think. Just tap."
    },
    ground: {
        title: "5-4-3-2-1 Grounding",
        instruction: "Feet flat on the floor. Feel the ground beneath you.\n\n• Name 5 things you can see\n• Name 4 things you can touch\n• Name 3 things you can hear\n• Name 2 things you can smell\n• Name 1 thing you can taste\n\nThis brings your prefrontal cortex back online."
    },
    cold: {
        title: "Cold Water Protocol",
        instruction: "If you have access to cold water, splash it on your face or hold your wrists under cold water.\n\nThis activates the dive reflex and slows your heart rate within 30 seconds.\n\nAlternatively, hold an ice cube or cold object in your hands."
    }
};

// Phase guidance texts
const PHASE_GUIDANCE = {
    catch: {
        name: "CATCH",
        text: "You have 90 seconds. The chemicals in your body have a lifespan — they will pass if you let them. Your only job right now is to not add fuel. Let's ride this wave together."
    },
    contain: {
        name: "CONTAIN",
        text: "Take one physiological sigh: two quick inhales through the nose, one long exhale through the mouth. This activates your vagal brake. Your heart rate will start to drop in about 20 seconds."
    },
    stay: {
        name: "STAY",
        text: "This is the hard part. Your nervous system wants to do something — explode, fix, leave, numb. That urge is just incomplete survival energy looking for discharge. You don't have to act on it. You just have to stay."
    },
    complete: {
        name: "COMPLETE",
        text: "You're almost through. The chemistry is metabolizing. Notice: you didn't die. You didn't explode. You didn't collapse. You stayed. That's not nothing — that's everything. That's how neural pathways change."
    }
};

// Body area names
const BODY_AREAS = {
    'head': 'Head / Forehead',
    'throat': 'Jaw / Throat',
    'chest': 'Chest / Heart area',
    'solar-plexus': 'Solar plexus / Upper stomach',
    'belly': 'Belly / Lower stomach',
    'pelvis': 'Pelvis / Groin',
    'left-arm': 'Left arm / Hand',
    'right-arm': 'Right arm / Hand',
    'left-leg': 'Left leg / Foot',
    'right-leg': 'Right leg / Foot'
};

// Core mantras for carousel
const MANTRAS = [
    "Emotions are visitors. They stay for 90 seconds. Everything after that is a story you're telling yourself.",
    "You're not trying to think differently. You're trying to make your body stop believing it's in danger when it's not.",
    "The intensity of this response reveals the depth of the original wound. It's information, not weakness.",
    "Every second you stay with the sensation without acting on the old pattern, you're weakening the neural pathway.",
    "You are not the wound. You are the one healing it.",
    "I don't want you to feel better. I want you to become structurally aligned with the truth of who you already are."
];
