"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { projectFilters, projects } from "@/data/projects";
import type { Project, ProjectCategory } from "@/types";
import { ProjectModal } from "./ProjectModal";
import styles from "./site.module.css";

/** Project cards that open the photo and video pop-up. */
export function ProjectGrid({ filters = false }: { filters?: boolean }) {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const visible = projects.filter((p) => filter === "all" || p.category === filter);

  return (
    <>
      {filters ? (
        <div className={styles.filters} role="group" aria-label="Filter projects">
          {projectFilters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>
      ) : null}
      {/* The large lead card only makes sense when every project is showing. */}
      <div className={`${styles.workGrid} ${filter === "all" ? styles.workGridLead : ""}`}>
        {visible.map((project) => {
          const [name, job] = project.title.split(" — ");
          const hasVideo = project.gallery.some((item) => item.type === "video");
          return (
            <button
              key={project.index}
              type="button"
              className={styles.workCard}
              onClick={() => setSelected(project)}
            >
              <span className={styles.workPhoto}>
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(min-width: 900px) 58vw, 100vw"
                />
                {hasVideo ? (
                  <span className={styles.workVideo}>
                    <Play size={14} fill="currentColor" aria-hidden /> Video
                  </span>
                ) : null}
              </span>
              <span className={styles.workText}>
                <strong>{name}</strong>
                <span>{job}</span>
              </span>
            </button>
          );
        })}
      </div>
      {selected ? <ProjectModal project={selected} onClose={() => setSelected(null)} /> : null}
    </>
  );
}
