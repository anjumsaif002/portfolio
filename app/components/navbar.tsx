"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { navLinks, profile } from "../data";
import { Close, Menu, Moon, Sun } from "./icons";

export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  // Both icons are rendered; CSS (dark:) decides which one shows,
  // so there is no flicker and no state to sync.
  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark and light mode"
      className="grid h-9 w-9 place-items-center border border-line text-fg transition hover:border-fg"
    >
      <Sun className="hidden dark:block" width={16} height={16} />
      <Moon className="block dark:hidden" width={16} height={16} />
    </button>
  );
}

// Switches the colour style: Editorial (ink & rust) ⇄ Emerald (emerald & gold)
export function PaletteToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-palette") === "emerald" ? "editorial" : "emerald";
    root.setAttribute("data-palette", next);
    try {
      localStorage.setItem("palette", next);
    } catch {}
  };

  // The swatch is drawn with the current style's own colours,
  // so it always shows which style is active.
  return (
    <button
      onClick={toggle}
      aria-label="Switch colour style (Editorial or Emerald)"
      title="Switch style: Editorial / Emerald"
      className="group flex h-9 items-center gap-2 border border-line px-2.5 text-fg transition hover:border-fg"
    >
      <span className="relative h-4 w-6">
        <span className="absolute left-0 top-0 h-4 w-4 rounded-full bg-fg ring-1 ring-line" />
        <span className="absolute right-0 top-0 h-4 w-4 rounded-full bg-accent transition-transform group-hover:-translate-x-1" />
      </span>
      <span className="kicker hidden lg:inline">Style</span>
    </button>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Highlight the menu link of the section currently on screen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navLinks.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
        scrolled ? "glass-strong border-line" : "border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center bg-primary font-serif text-lg text-on-primary">AK</span>
          <span className="hidden font-serif text-2xl tracking-tight sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative py-1 text-[0.95rem] transition-colors ${
                  active === l.href ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {l.label}
                {active === l.href && (
                  <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-accent" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <PaletteToggle />
          <ThemeToggle />
          <a href="#contact" className="btn-primary hidden px-5 py-2 text-sm font-medium sm:inline-block">
            Hire me
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Open menu"
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center border border-line md:hidden"
          >
            {open ? <Close width={16} height={16} /> : <Menu width={16} height={16} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-strong overflow-hidden border-t border-line md:hidden"
          >
            {navLinks.map((l) => (
              <li key={l.href} className="border-b border-line">
                <a href={l.href} onClick={() => setOpen(false)} className="block px-5 py-4 font-serif text-3xl">
                  {l.label}
                </a>
              </li>
            ))}
            <li className="p-5">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn-primary block py-3 text-center font-medium"
              >
                Hire me
              </a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
