// components/AvatarDisplay.tsx
"use client";

import Image from "next/image";
import { Persona } from "@/lib/personas";

interface Props {
  persona: Persona;
  isSpeaking: boolean;
  isListening: boolean;
}

export default function AvatarDisplay({ persona, isSpeaking, isListening }: Props) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className={`relative w-64 h-64 rounded-2xl overflow-hidden border-4 transition-colors duration-300 ${
          isSpeaking
            ? "border-blue-500 shadow-lg shadow-blue-500/30"
            : isListening
            ? "border-emerald-500 shadow-lg shadow-emerald-500/30"
            : "border-neutral-700"
        }`}
      >
        <Image
          src={isSpeaking ? persona.images.talking : persona.images.idle}
          alt={persona.name}
          fill
          className="object-cover"
          priority
        />
      </div>
      <p className="text-sm text-neutral-400">
        {isSpeaking ? `${persona.name} is speaking…` : isListening ? "Listening…" : persona.name}
      </p>
    </div>
  );
}