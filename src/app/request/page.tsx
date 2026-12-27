import type { Metadata } from "next";
import Link from "next/link";
import { Check, LockKeyhole } from "lucide-react";
import { RequestForm } from "@/components/request-form";

export const metadata: Metadata = { title: "Request a website", description: "Tell WEBnex about your website project and request a tailored quote." };

export default function RequestPage() {
  return <main id="main-content"><section className="page-hero"><div className="shell"><div className="eyebrow"><span className="eyebrow-dot" />Project enquiry</div><h1>Let’s understand what your business needs.</h1><p>Share the basics and review your answers. We’ll email your request directly to the studio inbox and won’t store it on the website.</p></div></section><section className="content-wrap"><div className="shell quote-layout"><aside className="quote-aside"><h2>A thoughtful start to a good project.</h2><p>This request helps us understand the business, the website you have in mind, and what a useful next step could look like.</p><ul><li><Check size={13} />A few guided questions</li><li><Check size={13} />Review before sending</li><li><Check size={13} />Direct email delivery</li><li><LockKeyhole size={13} />Nothing is saved on the website</li></ul><p style={{ marginTop: 23, paddingTop: 17, borderTop: "1px solid #303d50", fontSize: 9 }}>Need a shorter first step? <Link href="/contact" style={{ color: "var(--lime)" }}>Contact us instead.</Link></p></aside><RequestForm /></div></section></main>;
}

