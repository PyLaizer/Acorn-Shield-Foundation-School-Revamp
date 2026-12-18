"use client";

import { Calendar, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AcornShieldCrest } from "@/components/brand/AcornShieldCrest";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { NAV_LINKS, SITE_INFO } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (mobileOpen) {
      setMobileOpen(false);
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-border-subtle bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? "shadow-sm" : "shadow-none"
      }`}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-6">
          {/* Brand Crest + Wordmark */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="group flex shrink-0 items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <AcornShieldCrest
              variant="light"
              size="md"
              className="transition-transform duration-200 ease-out group-hover:scale-105"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-heading text-lg font-bold tracking-tight text-navy sm:text-xl">
                {SITE_INFO.shortName}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-body">
                {SITE_INFO.subtitle}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((item) => {
              const active = isActiveLink(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-lg py-2 text-base transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                    active
                      ? "font-semibold text-navy"
                      : "font-medium text-slate-body hover:text-navy"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="active-nav-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gold"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <Button
              href="/admissions#tour"
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
            >
              <Calendar className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Book a Tour</span>
            </Button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-subtle bg-white text-navy transition-colors duration-150 hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            className="overflow-hidden border-t border-border-subtle bg-white shadow-lg lg:hidden"
          >
            <Container className="py-5">
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
                {NAV_LINKS.map((item, index) => {
                  const active = isActiveLink(item.href);
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.18, delay: index * 0.03 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                          active
                            ? "bg-ivory font-semibold text-navy"
                            : "font-medium text-slate-body hover:bg-ivory/60 hover:text-navy"
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full bg-gold"
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-4 flex flex-col gap-3 border-t border-border-subtle pt-4">
                <Button
                  href="/admissions#tour"
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  <Calendar className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Book a School Tour</span>
                </Button>

                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-subtle px-4 py-2.5 text-sm font-medium text-navy transition-colors hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold tabular-nums"
                >
                  <Phone className="h-4 w-4 text-forest" strokeWidth={1.75} aria-hidden="true" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
