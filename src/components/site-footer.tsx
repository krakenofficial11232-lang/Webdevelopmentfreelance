import Link from "next/link";

export function SiteFooter() {
  const email = process.env.NEXT_PUBLIC_BUSINESS_EMAIL ?? "7vyshnav07@gmail.com";
  return <footer className="footer"><div className="shell wrap"><div className="footer-top">
    <div><Link className="brand footer-brand" href="/" aria-label="WEBnex home"><span className="brand-mark" aria-hidden="true">W</span><span>WEBnex<small>Web design + development</small></span></Link><p className="footer-copy">An independent web studio helping businesses build a clearer, more useful online presence.</p></div>
    <div><h4>Explore</h4><div className="footer-links"><Link href="/services">Services</Link><Link href="/work">Our work</Link><Link href="/pricing">Pricing</Link><Link href="/about">About us</Link></div></div>
    <div><h4>Get in touch</h4><div className="footer-links"><Link href="/request">Request a website</Link><Link href="/contact">Contact</Link><Link href="/contact#faq">FAQs</Link></div></div>
    <div><h4>Contact details</h4><div className="footer-links"><a href={`mailto:${email}`}>{email}</a><a href="https://www.linkedin.com/in/vyshnav-manoharan-2929612a1" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/7vyshnav07-bot" target="_blank" rel="noreferrer">GitHub ↗</a></div></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} WEBnex.</span><span>Website design · Development · India</span></div></div></footer>;
}

