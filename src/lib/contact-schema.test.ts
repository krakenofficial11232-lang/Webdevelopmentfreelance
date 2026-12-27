import { describe, expect, it } from "vitest";
import { contactMessageSchema } from "./contact-schema";

describe("contactMessageSchema", () => {
  it("accepts a direct query with a valid reply address", () => {
    expect(contactMessageSchema.safeParse({ kind: "contact", name: "Asha Rao", email: "asha@example.com", message: "Could you help with a new website?" }).success).toBe(true);
  });

  it("accepts a complete project request", () => {
    expect(contactMessageSchema.safeParse({ kind: "quote", name: "Asha Rao", email: "asha@example.com", businessName: "Sunday Table", phone: "+91 98765 43210", category: "Cafe", websiteType: "Business website", pages: ["Home", "Contact"], description: "A neighbourhood cafe serving seasonal breakfast and lunch to local families.", features: ["Map and directions"], budget: "₹15,000 – ₹35,000", timeline: "Flexible", existingWebsite: "", references: "", additionalDetails: "", contactMethod: "Email" }).success).toBe(true);
  });

  it("rejects invalid email addresses and honeypot submissions", () => {
    const query = { kind: "contact", name: "Asha Rao", email: "bad-address", message: "Could you help with a new website?" };
    expect(contactMessageSchema.safeParse(query).success).toBe(false);
    expect(contactMessageSchema.safeParse({ ...query, email: "asha@example.com", website: "filled-by-bot" }).success).toBe(false);
  });
});

