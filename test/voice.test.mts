import test from "node:test";
import assert from "node:assert/strict";
import { pickEnglishFemaleVoice } from "../lib/voice.ts";

const voices = [
  { name: "Daniel", lang: "en-GB", localService: true },
  { name: "Samantha", lang: "en-US", localService: true },
  { name: "Google UK English Male", lang: "en-GB", localService: false },
  { name: "Microsoft Aria", lang: "en-US", localService: false },
  { name: "Kyoko", lang: "ja-JP", localService: true },
];

test("prefers a US English female voice", () => {
  assert.equal(pickEnglishFemaleVoice(voices)?.name, "Samantha");
});

test("falls back to any English female voice", () => {
  const withoutSamantha = voices.filter((voice) => voice.name !== "Samantha");
  assert.equal(
    pickEnglishFemaleVoice(withoutSamantha)?.name,
    "Microsoft Aria",
  );
});

test("falls back to the first English voice", () => {
  const onlyMale = voices.filter((voice) => !/female|aria|samantha/i.test(voice.name));
  assert.equal(pickEnglishFemaleVoice(onlyMale)?.name, "Daniel");
});

test("returns null when no English voices exist", () => {
  assert.equal(
    pickEnglishFemaleVoice([{ name: "Kyoko", lang: "ja-JP" }]),
    null,
  );
});