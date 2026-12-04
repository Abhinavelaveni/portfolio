import { profile } from "@/data/profile";
import Reveal from "./Reveal";

const socials = [
  { label: "LinkedIn", href: profile.social.linkedin },
  { label: "Instagram", href: profile.social.instagram },
  { label: "WhatsApp", href: profile.social.whatsapp },
];

const [localPart, domain] = profile.email.split("@");

/** The email address is the section: one line of display type on an inverted field. */
export default function Contact() {
  return (
    <section
      id="contact"
      className="frame relative flex min-h-[86svh] flex-col justify-between bg-foreground py-10 text-background sm:min-h-svh sm:py-12"
    >
      <Reveal>
        <h2 className="t-lead max-w-[22ch] font-bold">Have an idea? Let&apos;s build something useful.</h2>
        <p className="t-lead mt-3 max-w-[30ch] opacity-80">
          A full product, an internal tool, or an idea to talk through. Write to me.
        </p>
      </Reveal>

      <a
        href={`mailto:${profile.email}`}
        className="block py-16 text-[11.5vw] font-extrabold leading-[0.95] tracking-[-0.05em] transition-opacity duration-200 hover:opacity-60 sm:whitespace-nowrap sm:text-[7.5vw]"
      >
        {localPart}
        <span className="max-sm:block">@{domain}</span>
      </a>

      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <p>
          {profile.phone}
          <br />
          {profile.location}
        </p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2 font-semibold">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" className="transition-opacity duration-200 hover:opacity-60">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
