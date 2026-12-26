"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site, navLinks } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  return (
    <header className={`sticky top-0 z-30 bg-beet-deep text-white transition-shadow ${scrolled ? "shadow-lg shadow-black/25" : ""}`}>
      <div className="hidden bg-black/25 px-5 py-1.5 text-sm text-white/80 lg:block">
        <div className="wrap flex justify-between">
          <span>{site.hours}</span>
          <a href={site.phoneHref} className="hover:text-marigold">{site.phone}</a>
        </div>
      </div>
      <div className="wrap flex items-center justify-between px-5 py-3">
        <Link href="/" className="font-display text-xl leading-none">{site.name}</Link>
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active(l.href) ? "page" : undefined}
              className={`relative pb-0.5 text-sm font-medium transition-colors hover:text-marigold ${active(l.href) ? "text-marigold" : "text-white/85"}`}
            >
              {l.label}
              {active(l.href) && <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-marigold" />}
            </Link>
          ))}
          <Link href="/contact#quote" className="btn btn-gold !px-4 !py-2 text-sm">Get a quote</Link>
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          <a href={site.phoneHref} className="btn btn-gold !px-4 !py-2 text-sm">Call us</a>
          <button
            type="button"
            className="btn btn-outline-light !px-4 !py-2 text-sm"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            className="overflow-hidden border-t border-white/10 bg-beet-deep px-5 lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="pb-5 pt-2">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active(l.href) ? "page" : undefined}
                  className={`block border-b border-white/10 py-3 text-lg ${active(l.href) ? "text-marigold" : "text-white"}`}
                >
                  {l.label}
                </Link>
              ))}
              <Link href="/contact#quote" className="btn btn-gold mt-4 w-full">Get a quote</Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
