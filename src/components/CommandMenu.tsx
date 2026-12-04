import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Modal, Input, Kbd, useOverlayState } from "@heroui/react";
import {
  FiHome,
  FiUser,
  FiCode,
  FiFolder,
  FiBriefcase,
  FiMail,
  FiSun,
  FiMoon,
  FiFileText,
  FiGithub,
  FiSend,
  FiSearch,
  FiCornerDownLeft,
} from "react-icons/fi";
import { useTheme } from "@heroui/react";
import { profile } from "@/data/profile";

interface Command {
  id: string;
  label: string;
  hint?: string;
  icon: typeof FiHome;
  run: () => void;
}

export default function CommandMenu({ state }: { state: ReturnType<typeof useOverlayState> }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { setTheme } = useTheme();

  const goTo = (hash: string) => {
    state.close();
    requestAnimationFrame(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    });
  };

  const commands: Command[] = useMemo(
    () => [
      { id: "home", label: "Go to Home", icon: FiHome, run: () => goTo("#home") },
      { id: "about", label: "Go to About", icon: FiUser, run: () => goTo("#about") },
      { id: "skills", label: "Go to Skills", icon: FiCode, run: () => goTo("#skills") },
      { id: "projects", label: "Go to Projects", icon: FiFolder, run: () => goTo("#projects") },
      { id: "experience", label: "Go to Experience", icon: FiBriefcase, run: () => goTo("#experience") },
      { id: "contact", label: "Go to Contact", icon: FiMail, run: () => goTo("#contact") },
      {
        id: "theme-light",
        label: "Switch to light theme",
        icon: FiSun,
        run: () => {
          setTheme("light");
          state.close();
        },
      },
      {
        id: "theme-dark",
        label: "Switch to dark theme",
        icon: FiMoon,
        run: () => {
          setTheme("dark");
          state.close();
        },
      },
      {
        id: "resume",
        label: "Open resume",
        icon: FiFileText,
        run: () => {
          window.open(profile.resumeUrl, "_blank");
          state.close();
        },
      },
      {
        id: "github",
        label: "Open GitHub profile",
        icon: FiGithub,
        run: () => {
          window.open(profile.social.github, "_blank");
          state.close();
        },
      },
      {
        id: "message",
        label: "Send a message",
        hint: "Jumps to contact",
        icon: FiSend,
        run: () => goTo("#contact"),
      },
    ].filter(
      // Hide commands whose URL in data/profile.ts is still a placeholder.
      (c) =>
        !(c.id === "resume" && profile.resumeUrl === "#") &&
        !(c.id === "github" && profile.social.github === "https://github.com/")
    ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (state.isOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [state.isOpen]);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIndex]?.run();
    }
  };

  return (
    <Modal.Root state={state}>
      <Modal.Backdrop>
        <Modal.Container placement="top" size="md" className="mt-24">
          <Modal.Dialog aria-label="Command menu">
            <div className="flex items-center gap-3 bg-surface px-4 py-3">
              <FiSearch className="size-4 text-foreground/40" aria-hidden />
              <Input.Root
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a command or search..."
                aria-label="Command search"
                className="flex-1 border-none bg-transparent px-0 shadow-none focus:ring-0"
              />
              <Kbd.Root variant="light" className="text-[10px]">
                <Kbd.Content>Esc</Kbd.Content>
              </Kbd.Root>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <p className="px-3 py-8 text-center text-sm text-foreground/40">No matching commands.</p>
              )}
              {filtered.map((cmd, i) => (
                <button
                  key={cmd.id}
                  onClick={cmd.run}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                    i === activeIndex ? "bg-accent/12 text-foreground" : "text-foreground/75 hover:bg-foreground/5"
                  }`}
                >
                  <cmd.icon className="size-4 shrink-0 text-foreground/50" aria-hidden />
                  <span className="flex-1">{cmd.label}</span>
                  {cmd.hint && <span className="text-sm text-foreground/70">{cmd.hint}</span>}
                  {i === activeIndex && <FiCornerDownLeft className="size-3.5 text-foreground/30" aria-hidden />}
                </button>
              ))}
            </div>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal.Root>
  );
}
