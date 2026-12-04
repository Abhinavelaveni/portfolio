import { services } from "@/data/services";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="frame section-gap">
      <Reveal>
        <h2 className="t-head max-w-[16ch]">Services for real product needs.</h2>
      </Reveal>

      <div className="mt-[clamp(48px,7vw,96px)] space-y-14">
        {services.map((s, i) => (
          <Reveal key={s.id} delay={i * 70}>
            <div className="split">
              <div>
                <h3 className="t-lead font-bold">{s.title}</h3>
                <s.figure className="figure mt-2 max-w-60 lg:mt-6 lg:max-w-sm" />
              </div>
              <div>
                <p className="t-lead max-w-[40ch]">{s.description}</p>
                <p className="mt-4 max-w-[58ch] text-soft">{s.points.join(", ")}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
