import { profile } from "@/data/profile";
import { navItems } from "@/data/nav";

const socials = [
  { label: "LinkedIn", href: profile.social.linkedin },
  { label: "Instagram", href: profile.social.instagram },
  { label: "WhatsApp", href: profile.social.whatsapp },
  { label: "GitHub", href: profile.social.github },
].filter((s) => s.href !== "https://github.com/"); // hide until a real profile URL is set

export default function Footer() {
  return (
    <footer className="frame bg-background pb-8 pt-16 sm:pt-24">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
        <p className="col-span-2 max-w-[26ch] font-semibold md:col-span-1">{profile.tagline}</p>
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="link-ink">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <ul className="space-y-1">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" className="link-ink">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-soft">
          <a href={`mailto:${profile.email}`} className="link-ink break-all">
            {profile.email}
          </a>
          <br />
          {profile.location}
        </p>
      </div>

      <svg viewBox="0 0 1000 150" className="mt-24 block w-full" role="img" aria-label={profile.name}>
        <text
          x="0"
          y="128"
          fill="currentColor"
          fontFamily="var(--font-display)"
          fontWeight="800"
          fontSize="170"
          letterSpacing="-8"
          textLength="1000"
          lengthAdjust="spacingAndGlyphs"
        >
          {profile.name}
        </text>
      </svg>

      <div className="t-small mt-6 flex flex-col justify-between gap-2 text-soft sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <a href="#home" className="link-ink">
          Back to top
        </a>
      </div>
    </footer>
  );
}
