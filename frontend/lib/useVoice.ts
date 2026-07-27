// lib/useVoice.ts
"use client";

import { useRef, useCallback, useState } from "react";

type SpeechRecognitionType = any;

export function useVoice() {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState(""); // interim text, for on-screen feedback
  const recognitionRef = useRef<SpeechRecognitionType | null>(null);
  const finalTranscriptRef = useRef("");
  const resolveRef = useRef<((text: string) => void) | null>(null);

  // Starts listening and returns a promise that resolves once the user
  // manually stops (via stopListening()) — not on browser silence-detection.
  const listen = useCallback((): Promise<string> => {
    return new Promise((resolve, reject) => {
      const SpeechRecognition =
        (window as any).SpeechRecognition ||
        (window as any).webkitSpeechRecognition;

      if (!SpeechRecognition) {
        reject(new Error("SpeechRecognition not supported in this browser. Try Chrome."));
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = true;      // don't auto-stop on pauses
      recognition.interimResults = true;  // stream partial text for live feedback
      recognition.lang = "en-US";
      recognitionRef.current = recognition;
      finalTranscriptRef.current = "";
      setLiveTranscript("");
      resolveRef.current = resolve;

      recognition.onstart = () => setIsListening(true);

      recognition.onerror = (e: any) => {
        setIsListening(false);
        reject(new Error(`Speech recognition error: ${e.error}`));
      };

      recognition.onresult = (e: any) => {
        let interim = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const chunk = e.results[i][0].transcript;
          if (e.results[i].isFinal) {
            finalTranscriptRef.current += chunk + " ";
          } else {
            interim += chunk;
          }
        }
        setLiveTranscript(finalTranscriptRef.current + interim);
      };

      recognition.onend = () => {
        setIsListening(false);
        // onend fires both on manual stop() and (rarely) on its own —
        // resolve with whatever we've captured so far either way.
        const text = finalTranscriptRef.current.trim();
        resolveRef.current?.(text);
        resolveRef.current = null;
      };

      recognition.start();
    });
  }, []);

  // Call this when the user clicks "Done speaking"
  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
  }, []);

  const speak = useCallback((text: string, onEnd?: () => void) => {
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => {
      setIsSpeaking(false);
      onEnd?.();
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      onEnd?.();
    };

    window.speechSynthesis.speak(utterance);
  }, []);

  return { listen, stopListening, speak, isListening, isSpeaking, liveTranscript };
}