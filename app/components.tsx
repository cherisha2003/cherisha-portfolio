"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Code2, Link2, Mail, Menu, X } from "lucide-react";

const navigation = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header-wrap">
      <div className="site-header">
        <Link className="wordmark" href="/" onClick={() => setMenuOpen(false)}>
          <span>C</span>
          <b>Cherisha KG</b>
        </Link>
        <nav aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname.startsWith(item.href) ? "active" : ""}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a className="contact-link" href="https://www.linkedin.com/messaging/" target="_blank" rel="noreferrer">
          Let’s connect <ArrowUpRight size={14} />
        </a>
        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
      {menuOpen && (
        <div className="mobile-nav">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}<ArrowUpRight />
            </Link>
          ))}
          <a href="https://www.linkedin.com/messaging/" target="_blank" rel="noreferrer">
            Let’s connect<ArrowUpRight />
          </a>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="footer-identity">
        <b>Cherisha KG</b>
        <span>Software Engineering · Data Analysis</span>
      </div>
      <div className="socials">
        <a href="https://github.com/cherisha2003" target="_blank" rel="noreferrer" aria-label="GitHub"><Code2 /></a>
        <a href="https://www.linkedin.com/in/cherishakg/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Link2 /></a>
        <a href="mailto:cherishakg2003@gmail.com" aria-label="Email"><Mail /></a>
      </div>
      <small>© 2026 Cherisha Killari Giribabu</small>
    </footer>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return <><Header /><main>{children}</main><Footer /></>;
}
