import { afterEach, expect, test } from "vitest";
import { gateToken, sha256 } from "./gate";

const original = process.env.APP_PASSWORD;

afterEach(() => {
  process.env.APP_PASSWORD = original;
});

test("gate is off without a password", async () => {
  delete process.env.APP_PASSWORD;
  expect(await gateToken()).toBeNull();
});

test("gate token is the password hash, not the password", async () => {
  process.env.APP_PASSWORD = "rahasia";
  expect(await gateToken()).toBe(await sha256("rahasia"));
  expect(await gateToken()).not.toContain("rahasia");
});
