import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "./services.css";

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return (
    <div className="sv-page">
      <a className="sv-skip-link" href="#service-content">Skip to main content</a>
      <header className="sv-header">
        <div className="sv-header-inner">
          <Link href="/" className="sv-brand" aria-label="Weblynx Hive home">
            <Image src="/logo.webp" alt="Weblynx Hive" width={640} height={191} />
          </Link>
          <nav className="sv-header-nav" aria-label="Main navigation">
            <Link href="/services/">Services</Link>
            <Link href="/#work">Our work</Link>
            <Link href="/#about">The agency</Link>
          </nav>
          <Link href="/#contact" className="sv-button sv-header-cta">
            Let’s talk <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main id="service-content" className="sv-main">{children}</main>

      <footer className="sv-footer">
        <div className="sv-wrap sv-footer-main">
          <div>
            <Link href="/" className="sv-footer-brand">Weblynx Hive<span>.</span></Link>
            <p>Ideas. Code. Content.<br />Connected by purpose.</p>
          </div>
          <nav className="sv-footer-nav" aria-label="Footer navigation">
            <Link href="/services/">All services</Link>
            <Link href="/#work">Selected work</Link>
            <Link href="/#contact">Start a conversation</Link>
          </nav>
          <a className="sv-footer-email" href="mailto:contact.weblynx.hive@gmail.com">
            contact.weblynx.hive@gmail.com <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="sv-wrap sv-footer-note">
          <span>© {new Date().getFullYear()} Weblynx Hive</span>
          <span>BASED IN PAKISTAN. WORKING WORLDWIDE.</span>
        </div>
      </footer>
    </div>
  );
}
