import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface Persona {
    id: string;
    name: string;
    description: string;
    prompt: string;
    visual?: string; // For design system (e.g. usage hints)
    isDefault: boolean;
}

interface PersonaState {
    personas: Persona[];
    selectedPersonaId: string | null;
    addPersona: (persona: Persona) => void;
    updatePersona: (id: string, updated: Partial<Persona>) => void;
    deletePersona: (id: string) => void;
    setSelectedPersonaId: (id: string) => void;
}

const DEFAULT_PERSONAS: Persona[] = [
    {
        id: 'default-1',
        name: 'Business Formal',
        description: '직장 상사/고객',
        prompt: 'Convert this message into a formal business email suitable for a superior or client. Use polite and professional language (Honorifics/Polite).',
        isDefault: true,
    },
    {
        id: 'default-2',
        name: 'Friendly Informal',
        description: '친한 친구',
        prompt: 'Convert this message into a friendly, casual message for a close friend. Use informal language (Banmal) and emojis if appropriate.',
        isDefault: true,
    },
    {
        id: 'default-3',
        name: 'SNS Casual',
        description: '인스타/카톡',
        prompt: 'Convert this message into a trendy, short, and engaging social media post or KakaoTalk message. Use hashtags and emojis freely.',
        isDefault: true,
    },
    {
        id: 'default-4',
        name: 'Polite Honorific',
        description: '존댓말/CS',
        prompt: 'Convert this message into a polite and gentle tone, suitable for customer service or addressing a stranger. Use "Yo-body" style.',
        isDefault: true,
    },
    {
        id: 'default-5',
        name: 'Concise Report',
        description: '슬랙/보고',
        prompt: 'Convert this message into a concise, bullet-pointed status update suitable for Slack or a quick report. Remove fluff and focus on facts.',
        isDefault: true,
    },
];

export const usePersonaStore = create<PersonaState>()(
    persist(
        (set) => ({
            personas: DEFAULT_PERSONAS,
            selectedPersonaId: DEFAULT_PERSONAS[0].id,
            addPersona: (persona) =>
                set((state) => ({ personas: [...state.personas, persona] })),
            updatePersona: (id, updated) =>
                set((state) => ({
                    personas: state.personas.map((p) =>
                        p.id === id ? { ...p, ...updated } : p
                    ),
                })),
            deletePersona: (id) =>
                set((state) => ({
                    personas: state.personas.filter((p) => p.id !== id),
                })),
            setSelectedPersonaId: (id) => set({ selectedPersonaId: id }),
        }),
        {
            name: 'persona-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
