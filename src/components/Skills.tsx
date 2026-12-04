import { skills, categoryMeta, type SkillCategory } from "@/data/skills";
import Reveal from "./Reveal";

const categories: SkillCategory[] = ["frontend", "backend", "database", "devops"];

export default function Skills() {
  return (
    <section id="skills" className="frame section-gap">
      <div className="split">
        <Reveal>
          <h2 className="t-head max-w-[12ch]">Tools I reach for daily.</h2>
        </Reveal>

        <div className="space-y-16">
          {categories.map((cat, i) => (
            <Reveal key={cat} delay={i * 60}>
              <h3 className="t-body text-soft">
                {categoryMeta[cat].label}. {categoryMeta[cat].description}
              </h3>
              <ul className="mt-4">
                {skills
                  .filter((s) => s.category === cat)
                  .map((skill) => (
                    <li key={skill.name} className="flex min-h-14 items-baseline justify-between gap-6 py-2.5">
                      <span className="t-lead flex items-center gap-4 font-bold">
                        <skill.icon className="size-6 shrink-0" style={{ color: skill.color }} aria-hidden />
                        {skill.name}
                      </span>
                      <span className="text-right text-soft">{skill.note}</span>
                    </li>
                  ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
