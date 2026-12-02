import { Fragment } from "react";
import { skillGroups } from "@/content/site";
import { Icon } from "@/components/Icons";
import { SkillsPattern } from "@/components/art/SkillsPattern";

export function Skills() {
  return (
    <section className="skills panel" id="skills" aria-labelledby="skills-title">
      <h1 className="h1" id="skills-title">
        Skills <Icon name="shield" />
      </h1>
      {skillGroups.map((group) => (
        <Fragment key={group.title}>
          <h2>{group.title}</h2>
          <ul>
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Fragment>
      ))}
      <div className="img" aria-hidden="true">
        <SkillsPattern />
      </div>
    </section>
  );
}
