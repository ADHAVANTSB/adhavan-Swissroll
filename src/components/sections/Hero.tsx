import { profile } from "@/content/site";
import { ArrowRight } from "@/components/Icons";
import { HeroArt } from "@/components/Art";

interface HeroProps {
  onNavigate: (index: number) => void;
  isActive: boolean;
}

export function Hero({ onNavigate, isActive }: HeroProps) {
  return (
    <section
      id="hero"
      className={`panel hero ${isActive ? "is-active" : ""}`}
      aria-labelledby="hero-title"
    >
      <div className="orb" aria-hidden="true" />
      <div className="hero-copy">
        <p className="eyebrow reveal">
          <span className="eyebrow-index">01</span>
          <span className="eyebrow-rule" aria-hidden="true" />
          Portfolio · Chennai, India
        </p>

        <h1 id="hero-title" className="hero-name reveal" aria-label={profile.name}>
          <span className="hero-initial" aria-hidden="true">
            A
          </span>
          <span className="hero-rest" aria-hidden="true">
            {profile.displayName.slice(1)}
          </span>
          <span className="hero-suffix" aria-hidden="true">
            {profile.suffix}
          </span>
        </h1>

        <p className="hero-role reveal">
          {profile.role} <span className="role-focus">/ {profile.focus}</span>
          <span className="cursor" aria-hidden="true" />
        </p>

        <p className="hero-intro reveal">{profile.intro}</p>

        <div className="hero-actions reveal">
          <a
            className="text-link"
            href="#work"
            onClick={(event) => {
              event.preventDefault();
              onNavigate(3);
            }}
          >
            Selected work <ArrowRight />
          </a>
          <a
            className="text-link muted-link"
            href="#connect"
            onClick={(event) => {
              event.preventDefault();
              onNavigate(5);
            }}
          >
            Get in touch
          </a>
        </div>
      </div>

      <HeroArt className="hero-art reveal" />
      <div className="hero-caption" aria-hidden="true">
        <span>01</span>
        <span>Adhavan T S B</span>
      </div>
    </section>
  );
}
