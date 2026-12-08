import { describe, expect, it } from "vitest";
import { inquirySchema, experienceOptions } from "@/lib/inquiry-schema";

const request = { name: "Teszt Pár", email: "teszt@example.com", phone: "+36 30 123 4567", weddingDate: "2027-06-12", venue: "Budapest", experience: "Butterfly Moment", guestCount: "80", message: "", consent: true, website: "" };
describe("Wedding inquiry rules", () => {
  it("requires GDPR consent", () => {
    expect(inquirySchema.safeParse({ ...request, consent: false }).success).toBe(false);
    expect(inquirySchema.safeParse(request).success).toBe(true);
  });
  it("accepts all five requested experience choices", () => {
    expect(experienceOptions).toHaveLength(5);
    for (const experience of experienceOptions) expect(inquirySchema.safeParse({ ...request, experience }).success).toBe(true);
    expect(inquirySchema.safeParse({ ...request, experience: "Unknown" }).success).toBe(false);
  });
  it("rejects invalid contact information", () => {
    expect(inquirySchema.safeParse({ ...request, email: "invalid" }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...request, phone: "abcdefghi" }).success).toBe(false);
  });
});