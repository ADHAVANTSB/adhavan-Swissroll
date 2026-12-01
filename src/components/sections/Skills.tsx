import type { CSSProperties } from "react";
import { skillGroups } from "@/content/site";
import { PixelGrid } from "@/components/Art";
import { SectionHeading } from "@/components/SectionHeading";

export function Skills({ isActive }: { isActive: boolean }) {
  return (
    <section
      id="skills"
      className={`panel skills ${isActive ? "is-active" : ""}`}
      aria-labelledby="skills-title"
    >
      <div className={`pixel-wrap ${isActive ? "is-running" : ""}`} aria-hidden="true">
        <PixelGrid className="pixel-grid" />
        <span className="pixel-caption">Build · Ship · Learn</span>
      </div>

      <SectionHeading
        index="03"
        eyebrow="What I work with"
        title="Skills"
        id="skills-title"
        aside={
          <p className="section-aside-text">
            A practical toolkit for taking a product from API to interface.
          </p>
        }
      />

      <div className="skill-grid">
        {skillGroups.map((group, groupIndex) => (
          <div
            className="skill-group reveal"
            key={group.title}
            style={{ "--d": `${80 + groupIndex * 90}ms` } as CSSProperties}
          >
            <h2>{group.title}</h2>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
