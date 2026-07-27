export function getSpeechRecognitionErrorMessage(error) {
  const value = typeof error === "string" ? error : error?.error || error?.message || "";
  const normalized = String(value).toLowerCase();

  const messages = {
    network: "The speech service could not reach the network. Please check your connection and try again.",
    "not-allowed": "Microphone access was denied. Please allow microphone access and try again.",
    "audio-capture": "Your browser could not access the microphone. Please check your device settings.",
    "service-not-allowed": "Speech recognition is not available in this browser. Please try Chrome or Edge.",
    "no-speech": "No speech was detected. Please speak a little louder and try again.",
    aborted: "Listening was canceled. Please try again.",
    "bad-grammar": "Speech recognition had trouble parsing your speech. Please try again.",
    "language-not-supported": "The selected language is not supported. Please try again in English.",
  };

  return messages[normalized] || `Speech recognition failed: ${value || "unknown error"}`;
}

export function getRequestErrorMessage(error) {
  const value = typeof error === "string" ? error : error?.message || "";
  const normalized = String(value).toLowerCase();

  if (normalized.includes("fetch") || normalized.includes("network") || normalized.includes("failed to fetch")) {
    return "The debate service could not be reached. Please check your connection and try again.";
  }

  if (normalized.includes("timeout")) {
    return "The debate service took too long to respond. Please try again.";
  }

  return value || "Something went wrong while starting the debate.";
}
