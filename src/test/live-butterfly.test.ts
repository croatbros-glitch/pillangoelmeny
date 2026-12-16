import { describe, expect, it } from "vitest";
import { getLiveButterflyPartnerUrl, liveButterflyPartnerUrl } from "@/lib/live-butterfly";

describe("live butterfly partner link", () => {
  it("does not provide a link while no partner URL is configured", () => {
    expect(liveButterflyPartnerUrl).toBe("");
    expect(getLiveButterflyPartnerUrl()).toBeNull();
  });

  it("only accepts absolute HTTPS URLs without embedded credentials", () => {
    expect(getLiveButterflyPartnerUrl(" https://example.com/partner ")).toBe("https://example.com/partner");
    for (const value of ["", "/partner", "javascript:alert(1)", "http://example.com", "https://user:pass@example.com"]) {
      expect(getLiveButterflyPartnerUrl(value)).toBeNull();
    }
  });
});