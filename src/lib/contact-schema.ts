import { z } from "zod";

const blockedPatterns = [
  /<\s*\/?\s*[a-z!][^>]*>/i,
  /(?:javascript|vbscript|data)\s*:/i,
  /\bon[a-z]{2,}\s*=/i,
  /\$\{|\{\{|\}\}|<%|%>/,
  /(?:&&|\|\||\$\(|`|=>)/,
  /(?:^|[\s;&|])(?:sudo|powershell|pwsh|cmd(?:\.exe)?|bash|zsh|curl|wget|invoke-webrequest|invoke-expression|iex|chmod|chown|shutdown|format|npm|npx|node|python|pip|apt|brew)\s+(?:-[a-z/]|\/c\b|install\b|exec\b|run\b|remove\b)/im,
  /(?:^|[\s;&|])(?:rm|del|git)\s+(?:-[a-z]|clone\b|push\b|reset\b|checkout\b)/im,
  /\b(?:union\s+select|select\s+.{1,100}\s+from|insert\s+into|drop\s+(?:table|database)|delete\s+from|update\s+\w+\s+set)\b/i,
  /\b(?:eval|exec)\s*\(|\bdocument\s*\.\s*cookie\b|\bprocess\s*\.\s*env\b/i,
];

const isSafeFormText = (value: string) =>
  !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f<>]/.test(value) &&
  !blockedPatterns.some((pattern) => pattern.test(value));

const safeText = (min: number, max: number) =>
  z.string().trim().min(min).max(max).refine(isSafeFormText, "Remove code, markup, or commands and try again.");

const email = z.string().trim().email().max(254).transform((value) => value.toLowerCase());
const name = safeText(2, 100);
const optionalUrl = safeText(0, 500).refine((value) => {
  if (!value) return true;
  try { const url = new URL(value); return url.protocol === "https:" || url.protocol === "http:"; } catch { return false; }
}, "Enter a valid http or https URL.").optional().or(z.literal(""));

export const contactMessageSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("contact"),
    name,
    email,
    message: safeText(5, 3000),
    website: z.string().max(0).optional(),
  }),
  z.object({
    kind: z.literal("quote"),
    name,
    email,
    businessName: safeText(2, 120),
    phone: safeText(7, 30).regex(/^[+()\d\s.-]+$/),
    category: safeText(2, 80),
    websiteType: safeText(2, 80),
    pages: z.array(safeText(1, 60)).max(15),
    description: safeText(20, 3000),
    features: z.array(safeText(1, 80)).max(20),
    budget: safeText(1, 60),
    timeline: safeText(1, 60),
    existingWebsite: optionalUrl,
    references: safeText(0, 1000).optional().or(z.literal("")),
    additionalDetails: safeText(0, 3000).optional().or(z.literal("")),
    contactMethod: z.enum(["Email", "WhatsApp", "Phone"]),
    website: z.string().max(0).optional(),
  }),
]);

export type ContactMessage = z.infer<typeof contactMessageSchema>;


