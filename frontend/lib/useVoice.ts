"use client";

import { useRef, useCallback, useState } from "react";
import { getSpeechRecognitionErrorMessage } from "./speechErrors";

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: (() => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

type SpeechRecognitionWindow = Window &
  typeof globalThis & {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };

export function useVoice() {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState("");
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const finalTranscriptRef = useRef("");
  const resolveRef = useRef<((text: string) => void) | null>(null);
  const settledRef = useRef(false);

  const listen = useCallback((): Promise<string> => {
    return new Promise((resolve, reject) => {
      const SpeechRecognition =
        (window as SpeechRecognitionWindow).SpeechRecognition ||
        (window as SpeechRecognitionWindow).webkitSpeechRecognition;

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
      settledRef.current = false;

      recognition.onstart = () => setIsListening(true);

      recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
        if (settledRef.current) return;
        settledRef.current = true;
        setIsListening(false);
        reject(new Error(getSpeechRecognitionErrorMessage(event)));
      };

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        let interim = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const chunk = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscriptRef.current += chunk + " ";
          } else {
            interim += chunk;
          }
        }
        setLiveTranscript(finalTranscriptRef.current + interim);
      };

      recognition.onend = () => {
        if (settledRef.current) return;
        settledRef.current = true;
        setIsListening(false);

        const text = finalTranscriptRef.current.trim();
        resolveRef.current?.(text);
        resolveRef.current = null;
      };

      try {
        recognition.start();
      } catch {
        if (settledRef.current) return;
        settledRef.current = true;
        setIsListening(false);
        reject(new Error(getSpeechRecognitionErrorMessage({ error: "network" })));
      }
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