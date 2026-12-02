import { about } from "@/content/site";
import { Icon } from "@/components/Icons";

export function About() {
  return (
    <section className="about panel" id="about" aria-labelledby="about-title">
      <div className="section" aria-hidden="true" />
      <h1 id="about-title">
        About me <Icon name="gem" />
      </h1>
      <div className="img">
        <img src="img/goals.svg" alt="" width="989" height="610" />
      </div>
      <br />
      <p>{about}</p>
    </section>
  );
}
