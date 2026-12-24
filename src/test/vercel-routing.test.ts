import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const config = JSON.parse(readFileSync("vercel.json", "utf8"));

describe("Vercel direct page navigation", () => {
  it.each(["/outreach", "/sponsorship", "/meet-the-team", "/past-seasons"])(
    "serves the app for %s instead of a hosting 404",
    (pathname) => {
      const rewrite = config.rewrites.find((rule: { source: string }) =>
        new RegExp(`^${rule.source}$`).test(pathname),
      );
      expect(rewrite?.destination).toBe("/index.html");
    },
  );
});