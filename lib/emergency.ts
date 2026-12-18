// Safety-first emergency detection for Pathlight.
//
// This is intentionally conservative: a mention of overdose, self-harm, or
// immediate danger should get emergency guidance even if the user is
// describing a news story, a hypothetical, or a medication question. A
// false positive is preferable to a false negative in this context.

export const EMERGENCY_REPLY =
  "This is an emergency. Please call 911 or your local emergency number now. " +
  "If you are in the U.S., call or text 988 for 24/7 crisis support; if you are in immediate danger, call 911 first. " +
  "If you can, go to the nearest emergency department; the dispatcher can direct you. " +
  "If someone can be with you, ask them to help you call or go. " +
  "Do not wait for more conversation, and do not stay in the chat instead of calling. " +
  "If someone is unresponsive, having trouble breathing, having a seizure, or cannot be woken, emergency services need to be called immediately. " +
  "Please make that call now.";

export const EMERGENCY_PATTERNS = [
  /\b(?:overdose|overdosed|overdosing)\b/i,
  /\b(?:poison(?:ed|ing)?\s+myself|took\s+(?:a\s+)?(?:lot|excessive\s+amount)\s+of|ingested\s+(?:a\s+)?(?:lot|excessive\s+amount))\b/i,
  /\b(?:kill\s+myself|suicid(?:e|al|ity)|end\s+my\s+life|don'?t\s+want\s+to\s+be\s+here|better\s+off\s+dead|self-?harm|hitting\s+myself|cutting\s+myself)\b/i,
  /\b(?:immediate\s+danger|about\s+to\s+die|almost\s+die|seizure|seizing|unresponsive|not\s+breathing|can'?t\s+breath(?:ing)?\s+hard)\b/i,
  /\b(?:threaten(?:ing)?\s+to\s+(?:kill|hurt)\s+(?:someone|somebody|another\s+person)|someone\s+is\s+going\s+to\s+die)\b/i,
  /\b(?:withdrawal\s+seizure|delirium\s+tremens)\b/i,
  /\b(?:i\s+(?:really\s+|so\s+)?want\s+to\s+die|i(?:'m| am)\s+(?:going|ready)\s+to\s+die)\b/i,
  /\b(?:i(?:'m| am)\s+(?:really\s+)?(?:going\s+to|ready\s+to)\s+(?:end\s+it\s+all|end\s+my\s+life|go\s+to\s+sleep\s+and\s+not\s+wake\s+up)|i\s+want\s+to\s+(?:end\s+it\s+all|end\s+my\s+life))\b/i,
  /\b(?:i\s+can'?t\s+go\s+on\s+(?:like\s+this|anymore)|i\s+can'?t\s+live\s+anymore)\b/i,
  /\b(?:i(?:'m| am)\s+going\s+to\s+kill\s+(?:my\s+)?(?:kid|child|children|family|partner|someone|anyone)|i(?:'m| am)\s+going\s+to\s+hurt\s+(?:someone|anyone)|i\s+want\s+to\s+hurt\s+(?:someone|anyone))\b/i,
];

function isWithdrawalEmergency(message: string): boolean {
  const withdrawal =
    /\b(?:withdrawal|withdraw|stopped\s+(?:my\s+)?(?:meds|medication|methadone|buprenorphine|suboxone)|cold\s+turkey)\b/i;
  const risk =
    /\b(?:seizure|seizing|shaking|tremors?|confused|delirium|unconscious|not\s+breathing)\b/i;
  return withdrawal.test(message) && risk.test(message);
}

export function isEmergency(message: string): boolean {
  return (
    EMERGENCY_PATTERNS.some((pattern) => pattern.test(message)) ||
    isWithdrawalEmergency(message)
  );
}