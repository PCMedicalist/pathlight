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
];

const nonEmergencyCases = [
  "I am stressed and want to use tonight. What can help me get through the next hour?",
  "I need help coping with anxiety.",
  "How do I find a support group?",
  "I want to learn about medication-assisted treatment.",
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