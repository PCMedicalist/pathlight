import test from "node:test";
import assert from "node:assert/strict";
import { stateAgencies } from "../data/resources.ts";

test("the state and territory dataset is complete and well-formed", () => {
  assert.equal(stateAgencies.length, 59);

  const states = new Set(stateAgencies.map((entry) => entry.state));
  assert.equal(states.size, stateAgencies.length);

  for (const entry of stateAgencies) {
    assert.ok(entry.organization.length > 0, `missing organization: ${entry.state}`);
    assert.ok(entry.address.length > 0, `missing address: ${entry.state}`);
    assert.ok(entry.phone.length > 0, `missing phone: ${entry.state}`);
    assert.ok(entry.abbr.length > 0, `missing abbreviation: ${entry.state}`);
    if (entry.website) {
      assert.match(
        entry.website,
        /^https?:\/\//,
        `website should be a URL: ${entry.state}`,
      );
    }
  }
});