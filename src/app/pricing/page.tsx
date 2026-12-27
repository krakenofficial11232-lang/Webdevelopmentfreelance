import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import { packages } from "@/lib/content";

export const metadata: Metadata = { title: "Pricing", description: "Indicative INR website packages with clear scope and custom quotation options." };

export default function PricingPage() {
  return <main id="main-content"><section className="page-hero"><div className="shell"><div className="eyebrow"><span className="eyebrow-dot" />Pricing</div><h1>Clear starting points. Room to make it yours.</h1><p>These are indicative starting prices in INR. We’ll confirm your scope, terms, and delivery plan in a written proposal before any work begins.</p></div></section><section className="section white"><div className="shell"><div className="pricing-grid">{packages.map((pack) => <article key={pack.name} className={`price-card${pack.featured ? " featured" : ""}`}>{pack.featured && <span className="popular">MOST REQUESTED</span>}<h3>{pack.name} website</h3><p>{pack.note}</p><div className="price">{pack.price}<small>{pack.price === "Custom" ? "" : " / project"}</small></div><ul className="price-list">{pack.features.map((feature) => <li key={feature}><Check size={13} />{feature}</li>)}</ul><Link className={`button${pack.featured ? "" : " outline"}`} href="/request">Ask about this package <ArrowUpRight size={14} /></Link></article>)}</div><div className="prose-card" style={{ marginTop: 25 }}><h2 style={{ fontSize: 18 }}>What is usually outside the project price?</h2><p>Domain registration, paid themes or plugins, stock assets, payment provider fees, and ongoing maintenance are separate unless your proposal includes them. We’ll identify any third-party costs before you commit.</p><p>Milestones, review rounds, and the delivery schedule are agreed in writing. We don’t promise unlimited revisions or a fixed turnaround before we understand the scope.</p></div></div></section></main>;
}


