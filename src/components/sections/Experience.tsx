import {
  community,
  education,
  experience,
  profile,
} from "@/content/site";
import { Download } from "@/components/Icons";
import { SectionHeading } from "@/components/SectionHeading";

export function Experience({ isActive }: { isActive: boolean }) {
  return (
    <section
      id="experience"
      className={`panel experience ${isActive ? "is-active" : ""}`}
      aria-labelledby="experience-title"
    >
      <SectionHeading
        index="05"
        eyebrow="Where I've worked"
        title="Experience"
        id="experience-title"
        aside={
          <a className="text-link resume-link" href={profile.resume} download>
            Download résumé <Download />
          </a>
        }
      />

      <div className="experience-body">
        <div className="experience-main">
          <ol className="timeline">
            {experience.map((item) => (
              <li key={`${item.company}-${item.role}`} className="timeline-item reveal">
                <div className="timeline-meta">
                  <span>{item.period}</span>
                  <span>{item.location}</span>
                </div>
                <h2>
                  {item.role}
                  <span className="timeline-company">{item.company}</span>
                </h2>
                <p className="timeline-detail">{item.detail}</p>
                <p className="timeline-summary">{item.summary}</p>
              </li>
            ))}
          </ol>

          <div className="education-line reveal">
            <span className="education-label">Education</span>
            <div>
              <p className="education-degree">{education.degree}</p>
              <p className="education-meta">
                {education.institution} · {education.period} · {education.grade}
              </p>
            </div>
          </div>
        </div>

        <aside className="community-card reveal" aria-labelledby="community-title">
          <p className="community-eyebrow">Beyond the code</p>
          <div className="community-head">
            <h2 id="community-title">{community.org}</h2>
            <span>{community.period}</span>
          </div>
          <p className="community-role">{community.role}</p>
          <p className="community-intro">{community.intro}</p>

          <ul className="community-stats">
            {community.stats.map((stat) => (
              <li key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>

          <ul className="community-highlights">
            {community.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
