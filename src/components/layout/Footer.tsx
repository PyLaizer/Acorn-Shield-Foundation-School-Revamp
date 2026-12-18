import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { AcornShieldCrest } from "@/components/brand/AcornShieldCrest";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { NAV_LINKS, PROGRAM_LINKS, SITE_INFO, SOCIAL_LINKS } from "@/data/site";

function SocialIcon({ name }: { name: "Instagram" | "Facebook" | "YouTube" }) {
  if (name === "Instagram") {
    return (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }

  if (name === "Facebook") {
    return (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }

  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy text-slate-muted">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand & Socials */}
          <div className="flex flex-col gap-4 lg:col-span-3">
            <Link
              href="/"
              className="group inline-flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <AcornShieldCrest
                variant="dark"
                size="sm"
                className="transition-transform duration-200 group-hover:scale-105"
              />
              <span className="font-heading text-lg font-bold leading-snug text-white">
                {SITE_INFO.name}
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-relaxed text-slate-muted">
              &ldquo;{SITE_INFO.motto}&rdquo;
            </p>

            <div className="flex items-center gap-3 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-muted/25 text-slate-muted transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <SocialIcon name={social.name} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="flex flex-col gap-3 lg:col-span-2">
            <h2 className="font-heading text-base font-semibold text-white">Explore</h2>
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded text-sm text-slate-muted transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {link.label === "About" ? "About Us" : link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs */}
          <div className="flex flex-col gap-3 lg:col-span-3">
            <h2 className="font-heading text-base font-semibold text-white">Programs</h2>
            <ul className="flex flex-col gap-2">
              {PROGRAM_LINKS.map((program) => (
                <li key={program.href}>
                  <Link
                    href={program.href}
                    className="rounded text-sm text-slate-muted transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {program.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Visit & Contact */}
          <div className="flex flex-col gap-3 lg:col-span-4">
            <h2 className="font-heading text-base font-semibold text-white">
              Visit &amp; Contact
            </h2>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="text-sm leading-relaxed text-slate-muted">
                  {SITE_INFO.address}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-gold"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <a
                  href={SITE_INFO.phoneHref}
                  className="rounded text-sm text-slate-muted tabular-nums transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-gold"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <a
                  href={SITE_INFO.emailHref}
                  className="break-all rounded text-sm text-slate-muted transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  {SITE_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-navy-dark">
        <Container className="flex flex-col items-center justify-between gap-3 pt-4 pb-20 sm:flex-row sm:py-4 sm:pr-52">
          <p className="text-center text-sm text-slate-muted sm:text-left">
            &copy; {SITE_INFO.copyrightYear} {SITE_INFO.name}. All rights reserved.
          </p>
          <Link
            href="/admissions"
            className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Badge variant="gold" dot pulseDot>
              {SITE_INFO.admissionsSession}
            </Badge>
          </Link>
        </Container>
      </div>
    </footer>
  );
}
