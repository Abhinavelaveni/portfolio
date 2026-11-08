import { profile } from "@/data/profile";
import LinkButton from "./LinkButton";

/** The statement: the name at display size over the first frames of the page-wide film. */
export default function CinematicHero() {
  return (
    <section id="home" aria-label="Introduction" className="frame relative flex min-h-svh flex-col justify-end pb-10 sm:pb-12">
      <h1 className="t-display -ml-[0.04em] text-foreground">
        <span className="mask-line">
          <span>Abhinav</span>
        </span>
        <span className="mask-line">
          <span style={{ "--d": "110ms" } as React.CSSProperties}>Elaveni</span>
        </span>
      </h1>

      <div className="fade-up mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between" style={{ "--d": "700ms" } as React.CSSProperties}>
        <p className="t-lead max-w-[34ch] text-foreground">
          {profile.title} building modern digital products with React, Node.js and PHP.
        </p>
        <LinkButton href="#projects" variant="primary" size="lg">
          Explore my work
        </LinkButton>
      </div>
    </section>
  );
}
