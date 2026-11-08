import { experience, education } from "@/data/experience";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="frame section-gap">
      <Reveal>
        <h2 className="t-head max-w-[18ch]">Where I&apos;ve worked and what I&apos;ve built.</h2>
      </Reveal>

      <div className="mt-[clamp(48px,7vw,96px)] space-y-16">
        {experience.map((item, i) => (
          <Reveal key={item.company} delay={i * 80}>
            <div className="split">
              <p className="t-small text-soft">{item.date}</p>
              <div>
                <h3 className="t-lead font-bold">
                  {item.position}, {item.company}
                </h3>
                <p className="t-lead mt-4 max-w-[44ch]">{item.description}</p>
                <ul className="mt-5 max-w-[58ch] space-y-2">
                  {item.achievements.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
                <p className="mt-5 max-w-[58ch] text-soft">{item.stack.join(", ")}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-[clamp(80px,10vw,140px)] space-y-12">
        {education.map((ed) => (
          <Reveal key={ed.institution}>
            <div className="split">
              <p className="t-small text-soft">Education · {ed.duration}</p>
              <div>
                <h3 className="t-lead font-bold">{ed.institution}</h3>
                <p className="t-lead mt-3 max-w-[44ch]">{ed.degree}</p>
                <p className="t-small mt-3 max-w-[58ch] text-soft">{ed.focus}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
