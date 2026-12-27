"use client";

import { ArrowLeft, ArrowRight, LoaderCircle, Mail } from "lucide-react";
import { FormEvent, useState } from "react";

const serviceOptions = ["Business website", "Restaurant or cafe website", "E-commerce website", "Portfolio website", "Landing page", "Website redesign", "Maintenance", "SEO or performance"];
const pageOptions = ["Home", "About", "Services", "Products / menu", "Portfolio", "Contact", "FAQs", "Not sure yet"];
const featureOptions = ["Contact form", "WhatsApp link", "Booking / enquiry flow", "Online payments", "Product catalogue", "Map and directions", "Blog or updates", "Not sure yet"];
const blank = { name: "", businessName: "", email: "", phone: "", category: "", websiteType: "", pages: [] as string[], description: "", features: [] as string[], budget: "", timeline: "", existingWebsite: "", references: "", additionalDetails: "", contactMethod: "Email" };

function ToggleGroup({ options, value, onChange, name }: { options: string[]; value: string[]; onChange: (value: string[]) => void; name: string }) {
  return <div className="choice-grid">{options.map((option) => <label className="choice" key={option}><input type="checkbox" name={name} checked={value.includes(option)} onChange={(event) => onChange(event.target.checked ? [...value, option] : value.filter((item) => item !== option))} />{option}</label>)}</div>;
}

export function RequestForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(blank);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const update = (key: keyof typeof blank, value: string) => setForm((current) => ({ ...current, [key]: value }));
  const validateStep = () => {
    if (step === 0 && (!form.name.trim() || !form.businessName.trim() || !form.email.trim() || !form.phone.trim() || !form.category.trim())) return "Please complete your contact and business details.";
    if (step === 1 && (!form.websiteType || form.description.trim().length < 20)) return "Choose a website type and add at least a short business description.";
    if (step === 2 && (!form.budget || !form.timeline)) return "Choose a budget range and preferred timing.";
    return "";
  };
  const next = () => { const issue = validateStep(); if (issue) { setError(issue); return; } setError(""); setStep((current) => Math.min(3, current + 1)); };
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const issue = validateStep(); if (issue) { setError(issue); return; }
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind: "quote", ...form }) });
      const result = await response.json();
      if (!response.ok) { setError(result.error ?? "We couldn’t send your request. Please email us directly."); return; }
      setConfirmationSent(result.confirmationSent === true); setSent(true);
    } catch { setError("We couldn’t reach the email service. Please email us directly."); }
    finally { setBusy(false); }
  };
  const input = (key: keyof typeof blank, label: string, placeholder: string, type = "text", required = true) => <div className="field"><label htmlFor={key}>{label}{required ? " *" : ""}</label><input id={key} type={type} required={required} value={form[key] as string} onChange={(event) => update(key, event.target.value)} placeholder={placeholder} autoComplete={key === "name" ? "name" : key === "email" ? "email" : key === "phone" ? "tel" : "off"} /></div>;

  return <div className="form-card">
    <div className="form-progress" aria-label={`Step ${step + 1} of 4`}>{[0, 1, 2, 3].map((item) => <span key={item} className={item <= step ? "active" : ""} />)}</div>
    {sent ? <div className="success-box"><Mail size={24} /><h3>Your project request was sent.</h3><p>{confirmationSent ? "A confirmation email is on its way to you. We’ll reply using the contact details you provided." : "Your request reached WEBnex. We couldn’t send the confirmation email, so please check your email address or contact us directly."} The website does not keep a copy of your request.</p></div> : <form onSubmit={submit} noValidate>
      {step === 0 && <><h2 className="form-heading">First, tell us who you are.</h2><p className="form-sub">A few details help us understand your business and get back to you.</p><div className="form-grid">{input("name", "Your name", "Your full name")}{input("businessName", "Business name", "How customers know you")}{input("email", "Email address", "you@business.com", "email")}{input("phone", "WhatsApp or phone", "+91 98765 43210", "tel")}<div className="field full"><label htmlFor="category">Business category *</label><input id="category" required value={form.category} onChange={(event) => update("category", event.target.value)} placeholder="For example, cafe, consultant, local retail" /></div></div></>}
      {step === 1 && <><h2 className="form-heading">What should your website do?</h2><p className="form-sub">Choose what sounds close. You can add more context below.</p><div className="form-grid"><div className="field full"><label htmlFor="websiteType">Website type *</label><select id="websiteType" value={form.websiteType} onChange={(event) => update("websiteType", event.target.value)}><option value="">Select a starting point</option>{serviceOptions.map((option) => <option key={option}>{option}</option>)}</select></div><div className="field full"><label>Pages you may need</label><ToggleGroup name="pages" options={pageOptions} value={form.pages} onChange={(value) => setForm((current) => ({ ...current, pages: value }))} /></div><div className="field full"><label htmlFor="description">Tell us about your business and audience * (20–3,000 characters)</label><textarea id="description" minLength={20} maxLength={3000} value={form.description} onChange={(event) => update("description", event.target.value)} placeholder="What do you offer, who do you serve, and what should a visitor understand?" /></div><div className="field full"><label>Features you might need</label><ToggleGroup name="features" options={featureOptions} value={form.features} onChange={(value) => setForm((current) => ({ ...current, features: value }))} /></div></div></>}
      {step === 2 && <><h2 className="form-heading">Let’s talk about scope.</h2><p className="form-sub">These are guideposts, not commitments. We’ll confirm the details together.</p><div className="form-grid"><div className="field"><label htmlFor="budget">Estimated budget *</label><select id="budget" value={form.budget} onChange={(event) => update("budget", event.target.value)}><option value="">Choose a range</option><option>Under ₹15,000</option><option>₹15,000 – ₹35,000</option><option>₹35,000 – ₹75,000</option><option>₹75,000+</option><option>Need guidance</option></select></div><div className="field"><label htmlFor="timeline">Preferred timing *</label><select id="timeline" value={form.timeline} onChange={(event) => update("timeline", event.target.value)}><option value="">Choose a timeframe</option><option>Flexible</option><option>Within 1–2 months</option><option>Within 2–3 months</option><option>Have a specific date</option></select></div>{input("existingWebsite", "Existing website (optional)", "https://", "url", false)}{input("references", "Reference websites (optional)", "Paste URLs or tell us what you like", "text", false)}<div className="field full"><label htmlFor="additionalDetails">Anything else we should know? (optional)</label><textarea id="additionalDetails" maxLength={3000} value={form.additionalDetails} onChange={(event) => update("additionalDetails", event.target.value)} placeholder="A feature, concern, or context that would help us understand the project." /></div><div className="field"><label htmlFor="contactMethod">Best way to reach you *</label><select id="contactMethod" value={form.contactMethod} onChange={(event) => update("contactMethod", event.target.value)}><option>Email</option><option>WhatsApp</option><option>Phone</option></select></div></div></>}
      {step === 3 && <><h2 className="form-heading">Review your request.</h2><p className="form-sub">We’ll send your details directly to the studio’s business inbox by email. The website won’t retain them.</p><div className="prose-card" style={{ padding: 18 }}><p><strong>{form.name}</strong> · {form.businessName}<br />{form.email} · {form.phone}</p><p><strong>{form.websiteType}</strong> · {form.category}<br />Pages: {form.pages.length ? form.pages.join(", ") : "To be discussed"}</p><p>{form.description}</p><p>Budget: {form.budget} · Timing: {form.timeline}<br />Preferred contact: {form.contactMethod}</p></div></>}
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-actions">{step > 0 ? <button type="button" className="button outline small" onClick={() => { setError(""); setStep((current) => current - 1); }}><ArrowLeft size={13} /> Back</button> : <span />}{step < 3 ? <button type="button" className="button small" onClick={next}>Continue <ArrowRight size={13} /></button> : <button type="submit" className="button small" disabled={busy}>{busy ? <><LoaderCircle className="spin" size={13} /> Sending…</> : <>Send project request <Mail size={13} /></>}</button>}</div>
    </form>}
  </div>;
}


