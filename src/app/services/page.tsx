import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/content";

export const metadata: Metadata = { title: "Services", description: "Website design, development, maintenance, and practical digital support for small businesses." };

export default function ServicesPage() {
  return <main id="main-content"><section className="page-hero"><div className="shell"><div className="eyebrow"><span className="eyebrow-dot" />What we do</div><h1>Good websites, built around your business.</h1><p>Choose a starting point or tell us what you need. We’ll help shape the right scope for your business and budget.</p></div></section><section className="section white"><div className="shell"><div className="services-grid">{services.map((service) => { const Icon = service.icon; return <article className="service-card" key={service.title}><span className="service-icon"><Icon size={18} /></span><h3>{service.title}</h3><p>{service.description}</p><div className="service-foot"><span>{service.price}</span><Link href={`/request?service=${encodeURIComponent(service.title)}`}>Request <ArrowUpRight size={12} /></Link></div><div style={{ marginTop: 11, color: "#8a95a6", fontSize: 9 }}>Best for: {service.detail}</div></article>; })}</div></div></section><section className="section"><div className="shell"><div className="contact-band"><div><h2>Not sure where to begin?</h2><p>Share your goals and we can work through the options together.</p></div><Link className="button light" href="/request">Request a conversation <ArrowUpRight size={14} /></Link></div></div></section></main>;
}

