import assert from "node:assert/strict";
import test from "node:test";
import { isValidE164Phone, parseGuestCount, parseIsoDate } from "@/lib/journey-validation";

test("parseIsoDate accepts real ISO calendar dates", () => {
  assert.equal(parseIsoDate("2028-02-29")?.toISOString(), "2028-02-29T00:00:00.000Z");
  assert.equal(parseIsoDate("2027-01-01")?.toISOString(), "2027-01-01T00:00:00.000Z");
});

test("parseIsoDate rejects malformed and impossible dates", () => {
  assert.equal(parseIsoDate("2027-02-29"), undefined);
  assert.equal(parseIsoDate("2027-02-31"), undefined);
  assert.equal(parseIsoDate("01/02/2027"), undefined);
  assert.equal(parseIsoDate(null), undefined);
});

test("parseGuestCount accepts only whole numbers from 1 through 100", () => {
  assert.equal(parseGuestCount(2), 2);
  assert.equal(parseGuestCount("12"), 12);
  assert.equal(parseGuestCount("100"), 100);
  for (const value of [0, 101, 2.5, "2.5", "2abc", "", null, undefined]) {
    assert.equal(parseGuestCount(value), undefined, String(value));
  }
});

test("isValidE164Phone enforces international E.164 syntax", () => {
  assert.equal(isValidE164Phone("+254712345678"), true);
  assert.equal(isValidE164Phone("+14155552671"), true);
  assert.equal(isValidE164Phone("0712345678"), false);
  assert.equal(isValidE164Phone("+0123456789"), false);
  assert.equal(isValidE164Phone("+1234567"), false);
  assert.equal(isValidE164Phone("+1234567890123456"), false);
  assert.equal(isValidE164Phone(null), false);
});
