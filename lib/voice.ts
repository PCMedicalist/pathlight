export type VoiceLike = {
  name: string;
  lang: string;
  localService?: boolean;
};

export type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onresult: (event: {
    resultIndex: number;
    results: ArrayLike<ArrayLike<{ transcript: string }>>;
  }) => void;
};

export function pickEnglishFemaleVoice(
  voices: VoiceLike[],
): VoiceLike | null {
  const english = voices.filter((voice) =>
    voice.lang.toLowerCase().startsWith("en"),
  );
  if (english.length === 0) return null;

  const usEnglish = english.filter((voice) =>
    voice.lang.toLowerCase().startsWith("en-us"),
  );
  const pool = usEnglish.length > 0 ? usEnglish : english;

  const femalePattern =
    /\b(female|samantha|zira|aria|jenny|serena|karen|tessa|fiona|morgan|victoria)\b/i;
  return (
    pool.find((voice) => femalePattern.test(voice.name)) ??
    pool.find((voice) => /female/i.test(voice.name)) ??
    pool[0] ??
    null
  );
}

export function isSpeechSynthesisSupported() {
  return (
    typeof window !== "undefined" && "speechSynthesis" in window
  );
}

export function isSpeechRecognitionSupported() {
  if (typeof window === "undefined") return false;
  const win = window as Window & {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  return Boolean(win.SpeechRecognition ?? win.webkitSpeechRecognition);
}

export function getSpeechRecognition(): SpeechRecognitionLike | null {
  if (typeof window === "undefined") return null;
  const win = window as Window & {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  const Recognition = win.SpeechRecognition ?? win.webkitSpeechRecognition;
  return Recognition ? new Recognition() : null;
}

export function getEnglishFemaleVoice(): VoiceLike | null {
  if (!isSpeechSynthesisSupported()) return null;
  return pickEnglishFemaleVoice(window.speechSynthesis.getVoices());
}

export function speakText(
  text: string,
  voice?: VoiceLike | null,
): boolean {
  if (!isSpeechSynthesisSupported()) return false;

  const synthesis = window.speechSynthesis;
  synthesis.cancel();

  const selected = voice ?? getEnglishFemaleVoice();
  const utterance = new SpeechSynthesisUtterance(text);

  if (selected) {
    utterance.voice = selected as SpeechSynthesisVoice;
    utterance.lang = selected.lang;
  } else {
    utterance.lang = "en-US";
  }

  utterance.rate = 0.95;
  utterance.pitch = 1;
  utterance.volume = 1;

  synthesis.speak(utterance);
  return true;
}

export function stopSpeech() {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
}