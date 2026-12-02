import { projects, type Project } from "@/content/site";

export function Work() {
  return (
    <section className="work panel" id="work" aria-labelledby="work-title">
      <h1 className="h1" id="work-title">
        Work
      </h1>
      <div className="work-grid">
        {projects.map((project: Project) => (
          <article className="work-item" key={project.title}>
            <h2>{project.title}</h2>
            <p>{project.summary}</p>
            <p className="work-stack">{project.stack.join(" · ")}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
