import { useEffect, useState } from "react";
import { Button, Drawer, useOverlayState } from "@heroui/react";
import { FiMenu } from "react-icons/fi";
import { navItems } from "@/data/nav";
import { profile } from "@/data/profile";
import LinkButton from "./LinkButton";

const links = navItems.filter((item) => item.href !== "#home");
const hasResume = profile.resumeUrl !== "#";

export default function Navbar({ onOpenCommandMenu }: { onOpenCommandMenu: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const mobileMenu = useOverlayState();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`frame fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled ? "bg-background" : "bg-transparent"}`}
    >
      <nav aria-label="Primary" className="flex h-16 items-center justify-between">
        <a href="#home" className="font-mono text-xs uppercase tracking-[0.16em] text-foreground">
          <span className="font-bold">{profile.name}</span>
          <span className="hidden text-soft lg:inline"> — {profile.title}</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="link-ink font-mono text-xs uppercase tracking-[0.14em]">
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <button type="button" onClick={onOpenCommandMenu} className="link-ink font-mono text-xs uppercase tracking-[0.14em]">
              Search
            </button>
          </li>
        </ul>

        <div className="flex items-center gap-2">
          {hasResume && (
            <LinkButton href={profile.resumeUrl} variant="primary" size="sm" className="hidden md:inline-flex">
              Resume
            </LinkButton>
          )}
          <Button variant="ghost" isIconOnly aria-label="Open menu" className="md:hidden" onPress={mobileMenu.open}>
            <FiMenu className="size-5" aria-hidden />
          </Button>
        </div>
      </nav>

      <Drawer.Root state={mobileMenu}>
        <Drawer.Backdrop>
          <Drawer.Content placement="right" className="w-[82vw] max-w-xs">
            <Drawer.Dialog>
              <Drawer.Header>
                <span className="text-lg font-extrabold">Menu</span>
                <Drawer.CloseTrigger />
              </Drawer.Header>
              <Drawer.Body>
                <ul className="flex flex-col">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={mobileMenu.close}
                        className="block py-3 text-2xl font-extrabold tracking-tight text-foreground"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
                {hasResume && (
                  <div className="mt-8">
                    <LinkButton href={profile.resumeUrl} variant="primary" size="md" fullWidth>
                      Resume
                    </LinkButton>
                  </div>
                )}
              </Drawer.Body>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer.Root>
    </header>
  );
}
