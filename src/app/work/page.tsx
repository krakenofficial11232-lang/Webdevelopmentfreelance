import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WorkGrid } from "@/components/work-grid";
import styles from "./work.module.css";

export const metadata: Metadata = {
  title: "Recent website projects",
  description: "Websites designed and built by WEBnex, including live projects for Thanal Landscapes and Thanal & AGES Consortium.",
};

export default function WorkPage() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.intro}>
        <div className={`wrap ${styles.wrap}`}>
          <p className={styles.eyebrow}>Our work</p>
          <h1>Website design for client teams.</h1>
          <p className={styles.lead}>
            See two live websites WEBnex designed and built for the Thanal Landscapes and Thanal &amp; AGES teams.
          </p>
        </div>
      </section>
      <section className={styles.projects} aria-label="Selected live websites">
        <div className={`wrap ${styles.wrap}`}>
          <WorkGrid />
          <Link className={styles.nextStep} href="/request">
            Request a website <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
