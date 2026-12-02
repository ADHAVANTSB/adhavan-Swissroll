import { profile } from "@/content/site";
import { HeroArt } from "@/components/art/HeroArt";

export function Hero() {
  return (
    <section className="landing panel" id="hero" aria-labelledby="hero-name">
      <div className="section" aria-hidden="true" />
      <h1 className="name" id="hero-name">
        {profile.name}
      </h1>
      <h2 className="job">{profile.role}</h2>
      <br />
      <HeroArt />
    </section>
  );
}
