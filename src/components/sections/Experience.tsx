import { experience } from "@/content/site";

export function Experience() {
  return (
    <section
      className="experience panel"
      id="experience"
      aria-labelledby="experience-title"
    >
      <h1 className="h1" id="experience-title">
        Experience
      </h1>
      <div className="experience-list">
        {experience.map((role) => (
          <article className="experience-item" key={role.company}>
            <h2>{role.role}</h2>
            <p className="experience-meta">
              {role.company} <span aria-hidden="true">/</span> {role.period}
            </p>
            <p>{role.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
