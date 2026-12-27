import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { faqs, packages, services, workProjects } from "@/lib/content";
import styles from "./home.module.css";

const processSteps = [
  {
    number: "01",
    title: "Understand the business",
    description: "We learn what your website needs to explain and who it needs to reach.",
  },
  {
    number: "02",
    title: "Project scope",
    description: "You get a written plan for pages, features, costs, and review points.",
  },
  {
    number: "03",
    title: "Website design and build",
    description: "We shape the content and interface, then build the agreed website.",
  },
  {
    number: "04",
    title: "Site review and handover",
    description: "We check the finished site together and explain how to manage it.",
  },
];

export default function Home() {
  return (
    <main id="main-content" className={styles.home}>
      <section className={styles.hero} data-enter aria-labelledby="home-title">
        <div className={`wrap ${styles.wrap}`}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                Website design · India
              </p>
              <h1 id="home-title">
                Website design
                <span>for small businesses.</span>
              </h1>
            </div>
            <div className={styles.heroBottom}>
              <div className={styles.heroDetails}>
                <p className={styles.lead}>
                  We plan, design, and build responsive websites that help customers understand your business and take the next step.
                </p>
                <p className={styles.priceFact}>
                  Landing pages from <strong>₹9,999</strong>
                </p>
              </div>
              <div className={styles.heroActions}>
                <Link className={styles.primaryButton} href="/request">
                  Request a website <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
                <Link className={styles.secondaryLink} href="#work">
                  See our work <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
          <Link className={styles.scrollCue} href="#services">
            What we build <ArrowDown size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section id="services" className={styles.services} aria-labelledby="services-title">
        <div className={`wrap ${styles.wrap}`}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.sectionLabel}>Services</p>
              <h2 id="services-title">A website for the work you do.</h2>
            </div>
            <p className={styles.sectionIntro}>
              Start with the pages and tools your customers need. Add more when the business is ready.
            </p>
          </div>
          <div className={styles.serviceList}>
            {services.slice(0, 6).map((service, index) => (
              <details
                className={styles.serviceItem}
                key={service.title}
                open={index === 0}
              >
                <summary>
                  <span className={styles.serviceName}>{service.title}</span>
                  <span className={styles.servicePrice}>{service.price}</span>
                  <ArrowDown className={styles.serviceChevron} size={19} aria-hidden="true" />
                </summary>
                <p>{service.description}</p>
              </details>
            ))}
          </div>
          <Link className={styles.sectionLink} href="/services">
            See all services <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className={styles.process} aria-labelledby="process-title">
        <div className={`wrap ${styles.wrap}`}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.sectionLabelLight}>How we work</p>
              <h2 id="process-title">A clear process, from first call to handover.</h2>
            </div>
            <p className={styles.processIntro}>
              Each project moves from an agreed scope through design, development, and handover.
            </p>
          </div>
          <div className={styles.processGrid}>
            {processSteps.map((step) => (
              <article className={styles.processCard} key={step.number}>
                <span className={styles.stepNumber}>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
          <svg
            className={styles.processDiagram}
            viewBox="0 0 500 72"
            role="img"
            aria-label="Four connected stages from understanding the business to website handover"
          >
            <path d="M40 36H460" />
            <circle cx="40" cy="36" r="10" />
            <circle cx="180" cy="36" r="10" />
            <circle cx="320" cy="36" r="10" />
            <circle cx="460" cy="36" r="10" />
          </svg>
        </div>
      </section>

      <section
        id="work"
        className={styles.work}
        data-moment="word-highlight"
        aria-labelledby="work-title"
      >
        <div className={`wrap ${styles.wrap}`}>
          <div className={styles.projectHead}>
            <div>
              <p className={styles.sectionLabel}>Selected builds / 01—02</p>
              <h2 id="work-title">Recent website projects.</h2>
            </div>
            <div className={styles.projectIntro}>
              <p className="mo-wh__text">
                WEBnex designs and builds websites around the people and work behind each business.
              </p>
              <Link className={styles.sectionLink} href="/work">
                See all work <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className={styles.projectGrid}>
            {workProjects.map((project, index) => (
              <a
                className={styles.projectCard}
                href={project.href}
                key={project.name}
                target="_blank"
                rel="noreferrer"
              >
                <div className={styles.projectMeta}>
                  <div className={styles.projectMetaTop}>
                    <span>{project.category}</span>
                    <span>0{index + 1} / 02</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <span className={styles.projectVisit}>
                    Visit live website <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section
        className={styles.momentStatement}
        data-moment="word-highlight"
        aria-labelledby="statement-title"
      >
        <div className={`wrap ${styles.wrap}`}>
          <h2 id="statement-title">A useful website</h2>
          <p className="mo-wh__text">
            A website should explain your service, show your work, and make the next step{" "}
            <strong>clear</strong> for customers.
          </p>
        </div>
      </section>

      <section className={styles.pricing} aria-labelledby="pricing-title">
        <div className={`wrap ${styles.wrap}`}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.sectionLabel}>Pricing</p>
              <h2 id="pricing-title">Website prices and project scope.</h2>
            </div>
            <p className={styles.sectionIntro}>
              Indicative prices in INR. Your written proposal confirms scope, third-party costs, and payment milestones.
            </p>
          </div>
          <div className={styles.pricingGrid}>
            {packages.map((pack) => (
              <article
                key={pack.name}
                className={`${styles.priceCard} ${pack.featured ? styles.featured : ""}`}
              >
                {pack.featured && <p className={styles.popular}>Most requested</p>}
                <h3>{pack.name} website</h3>
                <p className={styles.packageNote}>{pack.note}</p>
                <p className={styles.price}>
                  {pack.price}
                  {pack.price !== "Custom" && <span> / project</span>}
                </p>
                <ul className={styles.priceList}>
                  {pack.features.map((feature) => (
                    <li key={feature}>
                      <Check size={16} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link className={styles.priceButton} href="/request">
                  Request a website <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <p className={styles.pricingNote}>
            Paid plugins, stock assets, and payment provider fees are separate unless stated in your proposal.
          </p>
        </div>
      </section>

      <section className={styles.faq} aria-labelledby="faq-title">
        <div className={`wrap ${styles.wrap}`}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.sectionLabel}>FAQs</p>
              <h2 id="faq-title">Before you request a website.</h2>
            </div>
            <Link className={styles.sectionLink} href="/contact#faq">
              More answers <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.faqGrid}>
            {faqs.slice(0, 4).map((faq) => (
              <article className={styles.faqItem} key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="contact-title">
        <div className={`wrap ${styles.wrap}`}>
          <div className={styles.contactCard}>
            <div className={styles.contactCopy}>
              <p className={styles.sectionLabelLight}>Start a project</p>
              <h2 id="contact-title">Tell us what your website needs to do.</h2>
              <p>Share a little about your business and the pages or features you have in mind.</p>
              <Link className={styles.contactButton} href="/request">
                Request a website <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <div className={styles.contactVisual} aria-hidden="true">
              <div className={styles.contactVisualHead}>
                <span>PROJECT WORKFLOW</span>
                <span>WEBNEX / 01</span>
              </div>
              <ol className={styles.workflow}>
                <li><span>01</span><strong>Understand the brief</strong><i>LISTEN</i></li>
                <li><span>02</span><strong>Shape the experience</strong><i>DESIGN</i></li>
                <li><span>03</span><strong>Build for every screen</strong><i>DEVELOP</i></li>
                <li><span>04</span><strong>Review and hand over</strong><i>LAUNCH</i></li>
              </ol>
              <div className={styles.contactVisualFoot}>
                <span>CLARITY BEFORE CODE</span>
                <span>SMALL TEAM / DIRECT COLLABORATION</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
