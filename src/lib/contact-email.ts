import type { ContactMessage } from "@/lib/contact-schema";

const escapeHtml = (value: string) => value
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&#39;");

const display = (value: string | undefined, fallback = "Not provided") => value?.trim() ? escapeHtml(value.trim()) : fallback;

function detailRow(label: string, value: string | undefined) {
  return `<tr><td style="padding:11px 0;border-bottom:1px solid #e9edf1;color:#778397;font-size:13px;width:38%;vertical-align:top">${escapeHtml(label)}</td><td style="padding:11px 0;border-bottom:1px solid #e9edf1;color:#182334;font-size:13px;font-weight:600;line-height:1.6;vertical-align:top">${display(value)}</td></tr>`;
}

function section(title: string, content: string) {
  return `<tr><td style="padding:24px 28px 0"><p style="margin:0 0 12px;color:#728096;font-size:10px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase">${escapeHtml(title)}</p>${content}</td></tr>`;
}

function paragraphBox(value: string | undefined) {
  return `<div style="padding:16px 18px;border:1px solid #e7ebef;border-radius:10px;background:#f8fafb;color:#273548;font-size:14px;line-height:1.8;white-space:pre-wrap;overflow-wrap:anywhere">${display(value)}</div>`;
}

export function buildContactEmail(data: ContactMessage) {
  const isQuote = data.kind === "quote";
  const subject = isQuote
    ? `New project enquiry · ${data.businessName.replace(/[\r\n\t]+/g, " ").slice(0, 120)}`
    : `New website message · ${data.name.replace(/[\r\n\t]+/g, " ").slice(0, 100)}`;

  const text = isQuote
    ? ["WEBnex · New project enquiry", "", `Name: ${data.name}`, `Business: ${data.businessName}`, `Reply email: ${data.email}`, `Phone / WhatsApp: ${data.phone}`, `Category: ${data.category}`, `Website type: ${data.websiteType}`, `Pages: ${data.pages.length ? data.pages.join(", ") : "Not specified"}`, `Features: ${data.features.length ? data.features.join(", ") : "Not specified"}`, `Budget: ${data.budget}`, `Preferred timing: ${data.timeline}`, `Existing website: ${data.existingWebsite || "Not provided"}`, `Reference websites: ${data.references || "Not provided"}`, `Preferred contact: ${data.contactMethod}`, "", "ABOUT THE BUSINESS", data.description, "", "ADDITIONAL REQUIREMENTS", data.additionalDetails || "None"].join("\n")
    : ["WEBnex · New website message", "", `Name: ${data.name}`, `Reply email: ${data.email}`, "", "MESSAGE", data.message].join("\n");

  const headline = isQuote ? "A new project request." : "A new message from your website.";
  const intro = isQuote
    ? `A project enquiry from <strong style="color:#f5f8fb">${escapeHtml(data.name)}</strong> at <strong style="color:#f5f8fb">${escapeHtml(data.businessName)}</strong> is ready for your review.`
    : `A new message from <strong style="color:#f5f8fb">${escapeHtml(data.name)}</strong> is ready for your review.`;

  const contactDetails = isQuote
    ? [detailRow("Your contact", data.name), detailRow("Business", data.businessName), detailRow("Reply email", data.email), detailRow("Phone / WhatsApp", data.phone)]
    : [detailRow("Your contact", data.name), detailRow("Reply email", data.email)];

  const projectDetails = isQuote ? [
    detailRow("Business category", data.category),
    detailRow("Website type", data.websiteType),
    detailRow("Pages", data.pages.length ? data.pages.join(", ") : "Not specified"),
    detailRow("Features", data.features.length ? data.features.join(", ") : "Not specified"),
    detailRow("Estimated budget", data.budget),
    detailRow("Preferred timing", data.timeline),
    detailRow("Best way to reach you", data.contactMethod),
    detailRow("Current website", data.existingWebsite || "Not provided"),
    detailRow("References", data.references || "Not provided"),
  ].join("") : "";

  const body = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escapeHtml(subject)}</title></head><body style="margin:0;padding:32px 12px;background:#eef2f5;font-family:Arial,Helvetica,sans-serif;color:#182334"><div style="display:none;max-height:0;overflow:hidden;opacity:0">${escapeHtml(headline)} From ${escapeHtml(data.name)}.</div><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:640px;margin:0 auto;border-collapse:separate"><tr><td style="padding:23px 28px;background:#111a27;border-radius:14px 14px 0 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="width:42px"><div style="width:36px;height:36px;line-height:36px;text-align:center;border-radius:10px;background:#76dfc2;color:#07130f;font-size:15px;font-weight:800">W.</div></td><td style="padding-left:10px;color:#f5f8fb;font-size:17px;font-weight:700;letter-spacing:-.4px">WEBnex<br><span style="color:#9baabc;font-size:9px;font-weight:600;letter-spacing:1.5px">WEBSITE ENQUIRY</span></td><td align="right" style="color:#83e5ca;font-size:10px;font-weight:700;letter-spacing:1.2px">${isQuote ? "PROJECT REQUEST" : "QUICK QUERY"}</td></tr></table></td></tr><tr><td style="padding:28px;background:#fff;border:1px solid #e2e8ed;border-top:0;border-radius:0 0 14px 14px"><h1 style="margin:0 0 8px;color:#152235;font-size:25px;line-height:1.25;letter-spacing:-.7px">${escapeHtml(headline)}</h1><p style="margin:0;color:#718096;font-size:13px;line-height:1.7">${intro}</p><table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin-top:24px;padding:0 16px;border:1px solid #e6ebef;border-radius:10px;background:#fbfcfd"><tr><td><table role="presentation" cellpadding="0" cellspacing="0" width="100%">${contactDetails.join("")}</table></td></tr></table>${isQuote ? `<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin-top:22px"><tr><td><p style="margin:0 0 10px;color:#728096;font-size:10px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase">Project details</p><table role="presentation" cellpadding="0" cellspacing="0" width="100%">${projectDetails}</table></td></tr></table>${section("About the business", paragraphBox(data.description))}${data.additionalDetails?.trim() ? section("Additional requirements", paragraphBox(data.additionalDetails)) : ""}` : section("Their message", paragraphBox(data.message))}<table role="presentation" cellpadding="0" cellspacing="0" style="margin:26px 0 0"><tr><td style="border-radius:8px;background:#70d9ba"><a href="mailto:${encodeURIComponent(data.email)}" style="display:inline-block;padding:12px 18px;color:#07130f;text-decoration:none;font-size:13px;font-weight:700">Reply to ${escapeHtml(data.name)} &nbsp;→</a></td></tr></table><p style="margin:22px 0 0;padding-top:17px;border-top:1px solid #edf0f3;color:#94a0af;font-size:10px;line-height:1.6">Sent from the WEBnex website enquiry form. Replies go directly to the client’s email address.</p></td></tr><tr><td style="padding:16px 8px;text-align:center;color:#94a0af;font-size:10px">WEBnex · Thoughtful websites for small businesses</td></tr></table></body></html>`;

  return { subject, text, html: body };
}

export function buildClientConfirmationEmail(data: ContactMessage, businessEmail: string) {
  const isQuote = data.kind === "quote";
  const subject = isQuote ? "We received your project request · WEBnex" : "We received your message · WEBnex";
  const headline = isQuote ? `Thanks, ${data.name}.` : `Thanks for reaching out, ${data.name}.`;
  const intro = isQuote
    ? `Your project request for <strong style="color:#f5f8fb">${escapeHtml(data.businessName)}</strong> has arrived. We’ll review the details and reply to the email address you provided.`
    : "Your message has arrived safely. We’ll read it and reply to the email address you provided.";
  const summary = isQuote
    ? [detailRow("Business", data.businessName), detailRow("Website type", data.websiteType), detailRow("Budget range", data.budget), detailRow("Preferred timing", data.timeline), detailRow("Best way to reach you", data.contactMethod)]
    : [detailRow("Your email", data.email)];
  const content = isQuote
    ? `${section("Your request summary", `<table role="presentation" cellpadding="0" cellspacing="0" width="100%">${summary.join("")}</table>`)}${section("A note from you", paragraphBox(data.description))}`
    : section("Your message", paragraphBox(data.message));
  const text = isQuote
    ? ["WEBnex · We received your project request", "", `Hi ${data.name},`, "", `Your project request for ${data.businessName} has arrived. We’ll review the details and reply to this email address.`, "", `Website type: ${data.websiteType}`, `Budget range: ${data.budget}`, `Preferred timing: ${data.timeline}`, `Best way to reach you: ${data.contactMethod}`, "", "Your business description:", data.description, "", `Need to add something? Reply to this email or write to ${businessEmail}.`].join("\n")
    : ["WEBnex · We received your message", "", `Hi ${data.name},`, "", "Your message has arrived safely. We’ll read it and reply to the email address you provided.", "", "Your message:", data.message, "", `Need to add something? Reply to this email or write to ${businessEmail}.`].join("\n");
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escapeHtml(subject)}</title></head><body style="margin:0;padding:32px 12px;background:#eef2f5;font-family:Arial,Helvetica,sans-serif;color:#182334"><div style="display:none;max-height:0;overflow:hidden;opacity:0">We’ve received your ${isQuote ? "project request" : "message"}.</div><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:640px;margin:0 auto;border-collapse:separate"><tr><td style="padding:23px 28px;background:#111a27;border-radius:14px 14px 0 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="width:42px"><div style="width:36px;height:36px;line-height:36px;text-align:center;border-radius:10px;background:#76dfc2;color:#07130f;font-size:15px;font-weight:800">W.</div></td><td style="padding-left:10px;color:#f5f8fb;font-size:17px;font-weight:700;letter-spacing:-.4px">WEBnex<br><span style="color:#9baabc;font-size:9px;font-weight:600;letter-spacing:1.5px">THANK YOU FOR GETTING IN TOUCH</span></td><td align="right" style="color:#83e5ca;font-size:10px;font-weight:700;letter-spacing:1.2px">RECEIVED</td></tr></table></td></tr><tr><td style="padding:28px;background:#fff;border:1px solid #e2e8ed;border-top:0;border-radius:0 0 14px 14px"><h1 style="margin:0 0 8px;color:#152235;font-size:25px;line-height:1.25;letter-spacing:-.7px">${escapeHtml(headline)}</h1><p style="margin:0;color:#718096;font-size:13px;line-height:1.8">${intro}</p><table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin-top:22px;padding:0 16px;border:1px solid #e6ebef;border-radius:10px;background:#fbfcfd"><tr><td><table role="presentation" cellpadding="0" cellspacing="0" width="100%">${summary.join("")}</table></td></tr></table>${content}<table role="presentation" cellpadding="0" cellspacing="0" style="margin:25px 0 0"><tr><td style="border-radius:8px;background:#70d9ba"><a href="mailto:${encodeURIComponent(businessEmail)}" style="display:inline-block;padding:12px 18px;color:#07130f;text-decoration:none;font-size:13px;font-weight:700">Contact WEBnex &nbsp;→</a></td></tr></table><p style="margin:22px 0 0;padding-top:17px;border-top:1px solid #edf0f3;color:#94a0af;font-size:10px;line-height:1.6">This is an automatic confirmation from the WEBnex website. You can reply to this email if you’d like to add anything.</p></td></tr><tr><td style="padding:16px 8px;text-align:center;color:#94a0af;font-size:10px">WEBnex · Thoughtful websites for small businesses</td></tr></table></body></html>`;
  return { subject, text, html };
}
