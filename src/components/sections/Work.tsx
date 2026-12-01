"use client";

import { useState } from "react";
import { projects, type Project } from "@/content/site";
import { ArrowUpRight, ProjectGlyphIcon } from "@/components/Icons";
import { SectionHeading } from "@/components/SectionHeading";

export function Work({
  onOpen,
  isActive,
}: {
  onOpen: (project: Project) => void;
  isActive: boolean;
}) {
  const [previewId, setPreviewId] = useState(projects[0].id);
  const preview = projects.find((project) => project.id === previewId) ?? projects[0];

  return (
    <section
      id="work"
      className={`panel work ${isActive ? "is-active" : ""}`}
      aria-labelledby="work-title"
    >
      <SectionHeading
        index="04"
        eyebrow="Things I've built"
        title="Selected work"
        id="work-title"
        aside={
          <p className="section-aside-text">
            Five projects across healthcare, data and the web. Open one for a
            closer look.
          </p>
        }
      />

      <div className="work-body">
        <div className="work-list reveal">
          {projects.map((project) => (
            <button
              key={project.id}
              type="button"
              className={`project-row ${
                preview.id === project.id ? "is-previewed" : ""
              }`}
              onMouseEnter={() => setPreviewId(project.id)}
              onFocus={() => setPreviewId(project.id)}
              onClick={() => onOpen(project)}
              aria-haspopup="dialog"
              aria-label={`Open details for ${project.title}`}
            >
              <span className="project-number">{project.number}</span>
              <span className="project-main">
                <span className="project-title">
                  {project.title}
                  {project.active ? (
                    <span className="project-badge">Active</span>
                  ) : null}
                </span>
                <span className="project-category">{project.category}</span>
              </span>
              <span className="project-stack">
                {project.stack.slice(0, 3).join(" · ")}
              </span>
              <span className="project-arrow" aria-hidden="true">
                <ArrowUpRight />
              </span>
            </button>
          ))}
        </div>

        <aside className="work-preview reveal" aria-hidden="true">
          <div className="preview-inner" key={preview.id}>
            <div className="preview-top">
              <span>Selected project</span>
              <span>
                {preview.number} / {String(projects.length).padStart(2, "0")}
              </span>
            </div>
            <ProjectGlyphIcon glyph={preview.glyph} className="preview-glyph" />
            <div className="preview-copy">
              <p className="preview-category">{preview.category}</p>
              <h2>{preview.title}</h2>
              <p>{preview.summary}</p>
            </div>
            <div className="preview-foot">
              <span>Click a project to open its details</span>
              <ArrowUpRight />
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
