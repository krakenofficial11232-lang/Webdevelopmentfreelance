"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, LoaderCircle, Mail } from "lucide-react";

export function ContactQuery() {
  const [name, setName] = useState("");
  const [sender, setSender] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError(""); setBusy(true);
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind: "contact", name, email: sender, message }) });
      const result = await response.json();
      if (!response.ok) { setError(result.error ?? "We couldn’t send your query. Please email us directly."); return; }
      setConfirmationSent(result.confirmationSent === true); setSent(true);
    } catch {
      setError("We couldn’t reach the email service. Please email us directly.");
    } finally { setBusy(false); }
  };
  return <form className="direct-query" onSubmit={submit}><div className="direct-query-heading"><span className="service-icon"><Mail size={17} /></span><div><h2>Send a quick query</h2><p>Goes directly to our business inbox. The website doesn’t keep a copy.</p></div></div>{sent ? <div className="success-box"><Mail size={23} /><h3>Your query was sent.</h3><p>{confirmationSent ? "A confirmation email is on its way to you." : "Your message reached WEBnex. We couldn’t send the confirmation email, so please check your address or contact us directly."}</p></div> : <><div className="form-grid"><div className="field"><label htmlFor="query-name">Your name *</label><input id="query-name" required minLength={2} maxLength={100} value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" /></div><div className="field"><label htmlFor="query-email">Your email *</label><input id="query-email" type="email" required maxLength={254} value={sender} onChange={(event) => setSender(event.target.value)} autoComplete="email" /></div><div className="field full"><label htmlFor="query-message">Your query *</label><textarea id="query-message" required minLength={5} maxLength={3000} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="How can we help?" /></div></div>{error && <p className="form-error" role="alert">{error}</p>}<button className="button" type="submit" disabled={busy}>{busy ? <><LoaderCircle className="spin" size={14} /> Sending…</> : <>Send query <ArrowUpRight size={14} /></>}</button><p className="direct-query-note">Sent by email to the configured business inbox. No database or website storage is used.</p></>}</form>;
}


