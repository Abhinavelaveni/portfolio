import { profile } from "@/data/profile";
import { philosophy } from "@/data/experience";
import Reveal from "./Reveal";

const facts = [
  { label: "Based in", value: profile.location },
  { label: "Role", value: profile.title },
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
];

export default function About() {
  return (
    <section id="about" className="frame section-gap">
      <div className="split">
        <Reveal className="order-2 lg:order-1">
          <dl className="space-y-5">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="t-small text-soft">{f.label}</dt>
                <dd className="mt-1">
                  {f.href ? (
                    <a href={f.href} className="link-ink break-all">
                      {f.value}
                    </a>
                  ) : (
                    f.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <h2 className="t-head max-w-[20ch]">I own things end to end.</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="t-lead mt-10 max-w-[48ch]">{profile.bio}</p>
          </Reveal>
        </div>
      </div>

      <div className="split mt-[clamp(80px,10vw,140px)]">
        <Reveal>
          <h3 className="t-small text-soft">How I work</h3>
        </Reveal>
        <div className="grid gap-x-16 gap-y-12 xl:grid-cols-2">
          <Reveal delay={60}>
            <ul className="space-y-8">
              {philosophy.map((p) => (
                <li key={p.title}>
                  <p className="font-bold">{p.title}</p>
                  <p className="mt-1 max-w-[46ch]">{p.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <ul className="space-y-4">
              {profile.strengths.map((s) => (
                <li key={s} className="max-w-[46ch]">
                  {s}
                </li>
              ))}
              <li className="max-w-[46ch] pt-4">
                <span className="font-bold">Building now. </span>
                {profile.currentFocus}
              </li>
              <li className="max-w-[46ch]">
                <span className="font-bold">Exploring. </span>
                {profile.currentlyExploring}
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
