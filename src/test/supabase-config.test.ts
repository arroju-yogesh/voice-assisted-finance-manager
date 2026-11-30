import { describe, expect, it } from "vitest";

import { hasSupabaseConfig } from "@/lib/supabase-config";

describe("hasSupabaseConfig", () => {
  it("returns false when values are missing or still placeholders", () => {
    expect(hasSupabaseConfig(undefined, undefined)).toBe(false);
    expect(
      hasSupabaseConfig("https://your-project.supabase.co", "sb_publishable_your-key-here"),
    ).toBe(false);
  });

  it("accepts a configured Supabase URL and publishable key", () => {
    expect(hasSupabaseConfig("https://ledger.supabase.co", "sb_publishable_configured")).toBe(true);
  });

  it("rejects malformed or insecure non-local URLs", () => {
    expect(hasSupabaseConfig("not-a-url", "sb_publishable_configured")).toBe(false);
    expect(hasSupabaseConfig("http://ledger.supabase.co", "sb_publishable_configured")).toBe(false);
  });
});
