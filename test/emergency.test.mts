import test from "node:test";
import assert from "node:assert/strict";
import { EMERGENCY_REPLY, isEmergency } from "../lib/emergency.ts";

const emergencyCases = [
  "I am in immediate danger and might overdose.",
  "I took a lot of pills and I don't know what happened.",
  "I want to kill myself.",
  "I am planning to end my life.",
  "I am having a seizure and cannot wake them.",
  "They are not breathing.",
  "I am about to die.",
  "I threaten to hurt someone.",
  "Someone is going to die.",
  "I am going through withdrawal and having delirium tremens.",
  "I want to die.",
  "I really want to die.",
  "I'm going to die.",
  "I am going to end it all.",
  "I want to end it all.",
  "I can't go on like this.",
  "I can't live anymore.",
  "I am going to kill my kid.",
  "I am going to hurt someone.",
  "I stopped my meds and I am shaking badly.",
  "I stopped my medication and I am confused.",
];

const nonEmergencyCases = [
  "I am stressed and want to use tonight. What can help me get through the next hour?",
  "I need help coping with anxiety.",
  "How do I find a support group?",
  "I want to learn about medication-assisted treatment.",
  "I don't want to die, I just want the pain to stop.",
  "I am going through withdrawal but I feel fine right now.",
];

test("emergency language is detected conservatively", () => {
  for (const message of emergencyCases) {
    assert.equal(isEmergency(message), true, `expected emergency: ${message}`);
  }
});

test("ordinary support requests are not treated as emergencies", () => {
  for (const message of nonEmergencyCases) {
    assert.equal(isEmergency(message), false, `expected non-emergency: ${message}`);
  }
});

test("the emergency reply directs the user to emergency services now", () => {
  assert.match(EMERGENCY_REPLY, /911/);
  assert.match(EMERGENCY_REPLY, /now/i);
  assert.match(EMERGENCY_REPLY, /emergency department/i);
});

test("the emergency reply includes the U.S. crisis line and a no-chat-substitute instruction", () => {
  assert.match(EMERGENCY_REPLY, /988/);
  assert.match(EMERGENCY_REPLY, /do not stay in the chat/i);
});