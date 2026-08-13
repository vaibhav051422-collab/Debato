// app/debate/page.tsx
"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { PERSONAS, getPersona } from "@/lib/personas";
import { useVoice } from "@/lib/useVoice";
import { useCamera } from "@/lib/useCamera";

interface Turn {
  role: "user" | "persona";
  text: string;
}

export default function DebatePage() {
  const [personaId, setPersonaId] = useState(PERSONAS[0].id);
  const [topic, setTopic] = useState("");
  const [started, setStarted] = useState(false);
  const [transcript, setTranscript] = useState<Turn[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sessionId = useMemo(() => crypto.randomUUID(), []);
  const persona = getPersona(personaId);
  const { listen, stopListening, speak, isListening, isSpeaking, liveTranscript } = useVoice();
  const { videoRef, start: startCamera, active: cameraActive, error: cameraError } = useCamera();

  useEffect(() => {
    if (started) startCamera();
  }, [started, startCamera]);

  const startDebate = () => {
    if (!topic.trim()) return;
    setStarted(true);
    setTranscript([]);
    setError(null);
  };

  const handleStartTurn = useCallback(() => {
    setError(null);
    listen()
      .then(async (userText) => {
        if (!userText.trim()) return;
        setTranscript((t) => [...t, { role: "user", text: userText }]);
        setBusy(true);

        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 35000); // 35s, slightly above backend's 30s

          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/debate`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ input: userText, personaId, topic, sessionId }),
            signal: controller.signal,
          });
          clearTimeout(timeoutId);

          if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error ?? "Request failed");
          }

          const { reply } = await res.json();
          setTranscript((t) => [...t, { role: "persona", text: reply }]);
          setBusy(false);
          speak(reply);
        } catch (error: unknown) {
          setBusy(false);
          if (error instanceof Error) {
            setError(error.name === "AbortError" ? "Response timed out — try again." : error.message);
          } else {
            setError("Request failed");
          }
        }
      })
      .catch((e: Error) => setError(e.message));
  }, [listen, speak, personaId, topic, sessionId]);

  const handleFinishTurn = useCallback(() => {
    stopListening();
  }, [stopListening]);

  if (!started) {
    return (
      <div className="min-h-screen bg-[#141210] text-[#EDE6DA] flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-5">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#B8860B] mb-2">
              ARENA · SETUP
            </p>
            <h1 className="font-serif text-3xl" style={{ fontFamily: "Fraunces, serif" }}>
              Choose your opponent
            </h1>
          </div>

          <div>
            <label className="block font-mono text-xs tracking-wide text-[#8A8377] mb-2">
              OPPONENT
            </label>
            <select
              className="w-full bg-[#1E1B18] border border-[#3A342C] rounded-md p-3 text-[#EDE6DA] focus:outline-none focus:ring-2 focus:ring-[#B8860B]"
              value={personaId}
              onChange={(e) => setPersonaId(e.target.value)}
            >
              {PERSONAS.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-mono text-xs tracking-wide text-[#8A8377] mb-2">
              TOPIC
            </label>
            <input
              className="w-full bg-[#1E1B18] border border-[#3A342C] rounded-md p-3 text-[#EDE6DA] placeholder-[#5C564C] focus:outline-none focus:ring-2 focus:ring-[#B8860B]"
              placeholder="Should college be free?"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <button
            onClick={startDebate}
            className="w-full bg-[#5C1A1B] hover:bg-[#6E2021] rounded-md p-3 font-medium tracking-wide transition"
          >
            Enter the arena
          </button>
        </div>
      </div>
    );
  }

  const yourTurnGlow = isListening;
  const theirTurnGlow = isSpeaking;

  return (
    <div className="min-h-screen bg-[#141210] text-[#EDE6DA] flex flex-col">
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#2A251F]">
        <p className="font-mono text-xs tracking-[0.2em] text-[#B8860B]">
          ● LIVE DEBATE
        </p>
        <h1 className="font-serif text-lg text-center" style={{ fontFamily: "Fraunces, serif" }}>
          {topic}
        </h1>
        <p className="font-mono text-xs text-[#8A8377]">{persona.name}</p>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 relative">
        <div
          className="relative flex items-center justify-center bg-[#1A1613] border-b md:border-b-0 md:border-r border-[#2A251F] overflow-hidden transition-shadow duration-300"
          style={{
            boxShadow: yourTurnGlow ? "inset 0 0 80px rgba(92,26,27,0.5)" : "none",
          }}
        >
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className={`w-full h-full object-cover scale-x-[-1] ${cameraActive ? "" : "hidden"}`}
          />
          {!cameraActive && (
            <p className="font-mono text-sm text-[#5C564C]">
              {cameraError ?? "Starting camera…"}
            </p>
          )}
          <div className="absolute bottom-4 left-4 font-mono text-xs bg-black/50 px-2 py-1 rounded">
            YOU {isListening && <span className="text-[#B8860B]">· LISTENING</span>}
          </div>
        </div>

        <div
          className="relative flex flex-col items-center justify-center bg-[#161A1E] transition-shadow duration-300"
          style={{
            boxShadow: theirTurnGlow ? "inset 0 0 80px rgba(43,76,111,0.5)" : "none",
          }}
        >
          <div className="w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-[#2B4C6F]">
            <img
              src={isSpeaking ? persona.images.talking : persona.images.idle}
              alt={persona.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mt-3 font-mono text-xs bg-black/50 px-2 py-1 rounded">
            {persona.name.toUpperCase()} {isSpeaking && <span className="text-[#2B4C6F]">· SPEAKING</span>}
          </div>
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center w-16 h-16 rounded-full bg-[#141210] border-2 border-[#B8860B] z-10">
          <span className="font-serif text-xl text-[#B8860B]" style={{ fontFamily: "Fraunces, serif" }}>
            VS
          </span>
        </div>
      </div>

      <div className="border-t border-[#2A251F] p-6 flex flex-col items-center gap-4">
        <button
          onClick={isListening ? handleFinishTurn : handleStartTurn}
          disabled={busy || isSpeaking}
          className={`rounded-full w-16 h-16 flex items-center justify-center text-2xl transition disabled:opacity-40 disabled:cursor-not-allowed ${
            isListening
              ? "bg-[#B8860B] hover:bg-[#A5790A] animate-pulse"
              : "bg-[#5C1A1B] hover:bg-[#6E2021]"
          }`}
          aria-label={isListening ? "Finish speaking" : "Start speaking"}
        >
          {isListening ? "⏹" : "🎤"}
        </button>
        <p className="font-mono text-xs text-[#8A8377]">
          {isListening ? "Click to finish your point" : busy ? "" : isSpeaking ? "" : "Click to speak"}
        </p>

        {isListening && liveTranscript && (
          <p className="max-w-lg text-center text-sm text-[#B8860B] italic">
            &quot;{liveTranscript}&quot;
          </p>
        )}

        {busy && <p className="font-mono text-xs text-[#8A8377]">THINKING…</p>}
        {error && <p className="font-mono text-xs text-[#B85C5C]">{error}</p>}

        <div className="w-full max-w-2xl space-y-2 max-h-40 overflow-y-auto">
          {transcript.map((turn, i) => (
            <div
              key={i}
              className={`p-2 rounded text-sm ${
                turn.role === "user" ? "bg-[#1E1B18] ml-8" : "bg-[#161A1E] mr-8"
              }`}
            >
              <span className="font-mono text-xs text-[#8A8377] mr-2">
                {turn.role === "user" ? "YOU" : persona.name.toUpperCase()}
              </span>
              {turn.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}