import { about, profile } from "@/content/site";
import { AboutArt } from "@/components/Art";
import { SectionHeading } from "@/components/SectionHeading";

export function About({ isActive }: { isActive: boolean }) {
  return (
    <section
      id="about"
      className={`panel about ${isActive ? "is-active" : ""}`}
      aria-labelledby="about-title"
    >
      <div className="about-orb" aria-hidden="true" />
      <SectionHeading
        index="02"
        eyebrow="Who I am"
        title="About me"
        id="about-title"
        aside={
          <p className="section-aside-text">
            Based in {profile.location}. Building software with intent.
          </p>
        }
      />

      <div className="about-body">
        <div className="about-copy">
          {about.paragraphs.map((paragraph, index) => (
            <p
              key={paragraph}
              className={`reveal ${index === 0 ? "lead" : ""}`}
            >
              {paragraph}
            </p>
          ))}

          <dl className="about-facts reveal">
            {about.facts.map((fact) => (
              <div key={fact.label} className="about-fact">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="about-figure reveal">
          <AboutArt className="about-art" />
          <figcaption>
            <span>Chennai, IN</span>
            <span>Full stack · .NET + Angular</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
