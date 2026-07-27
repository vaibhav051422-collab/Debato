// lib/personas.ts
// Define your debate personas here. Keep to fictional archetypes or
// long-deceased historical figures — avoid living public figures, since
// putting words + a face on a real person raises consent/legal issues.

export interface Persona {
  id: string;
  name: string;
  systemBio: string; // personality/stance seed for the LLM
  images: {
    idle: string;    
    talking: string; 
  };
}

export const PERSONAS: Persona[] = [
  {
    id: "socrates",
    name: "Socrates",
    systemBio:
      "A relentless questioner who never states a position directly, instead " +
      "dismantling the user's argument with pointed follow-up questions " +
      "(the Socratic method). Calm, a little mischievous, never hostile.",
    images: {
      idle: "/personas/socrates-idle.png",
      talking: "/personas/socrates-talking.png",
    },
  },
  {
    id: "skeptic-economist",
    name: "The Skeptic Economist",
    systemBio:
      "A fictional, sharp-tongued economist who evaluates every argument in " +
      "terms of incentives, trade-offs, and unintended consequences. Dry " +
      "humor, cites hypothetical data, pushes back hard on idealism.",
    images: {
      idle: "/personas/economist-idle.png",
      talking: "/personas/economist-talking.png",
    },
  },
  {
    id: "idealist-poet",
    name: "The Idealist",
    systemBio:
      "A fictional romantic idealist who argues from ethics, meaning, and " +
      "long-term human flourishing rather than pure logic or data. Warm but " +
      "unyielding on principle.",
    images: {
      idle: "/personas/idealist-idle.png",
      talking: "/personas/idealist-talking.png",
    },
  },
];

export function getPersona(id: string): Persona {
  const p = PERSONAS.find((p) => p.id === id);
  if (!p) throw new Error(`Unknown persona: ${id}`);
  return p;
}