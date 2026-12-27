import { ArrowUpRight } from "lucide-react";
import { workProjects } from "@/lib/content";
import styles from "./work-grid.module.css";

type WorkGridProps = {
  compact?: boolean;
};

export function WorkGrid({ compact = false }: WorkGridProps) {
  return (
    <div className={`${styles.grid} ${compact ? styles.compact : ""}`}>
      {workProjects.map((project) => (
        <a className={styles.card} href={project.href} key={project.name}>
          <div className={styles.details}>
            <p className={styles.category}>{project.category}</p>
            <div className={styles.titleRow}>
              <h3>{project.name}</h3>
              <ArrowUpRight size={20} aria-hidden="true" />
            </div>
            <p className={styles.description}>{project.description}</p>
            <span className={styles.visit}>Visit website</span>
          </div>
        </a>
      ))}
    </div>
  );
}
