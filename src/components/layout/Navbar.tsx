"use client";

import Image from "next/image";
import Link from "next/link";
import { navLinks } from "@/data/navigation";
import { site } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import MobileNav from "./MobileNav";

export default function Navbar() {
  const activeSection = useActiveSection();

  const isActive = (href: string) => {
    if (href === "/" && activeSection === "") return true;
    if (href.startsWith("/#") && href.slice(1) === activeSection) return true;
    if (href === activeSection) return true;
    return false;
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-gradient-to-b from-black/50 to-transparent">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-4 md:px-8 h-20">
        <div className="flex md:hidden items-center">
          <MobileNav />
        </div>

        <div className="flex md:hidden items-center gap-3">
          <span className="text-xs text-white/70 font-medium">{site.phone}</span>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center h-8 w-8 text-brand-gold border border-brand-gold/60 rounded-full hover:bg-brand-gold hover:text-brand-dark transition-all duration-300"
            aria-label="تواصل معنا"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
            </svg>
          </Link>
        </div>

        <Link href="/" className="block">
          <Image
            src="/images/logo/logo.png"
            alt={site.name}
            width={120}
            height={40}
            className="h-10 md:h-20 w-auto"
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center justify-center flex-1 gap-0.5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`px-3 py-2 text-sm transition-colors rounded-lg whitespace-nowrap ${
                isActive(link.href)
                  ? "text-brand-gold bg-brand-gold/10 shadow-lg shadow-brand-gold/25"
                  : "text-white/80 hover:text-brand-gold hover:bg-brand-gold/10 hover:shadow-lg hover:shadow-brand-gold/25"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <span className="text-sm text-white/80 font-medium tracking-wide">
            {site.phone}
          </span>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center h-10 w-10 text-brand-gold border border-brand-gold/60 rounded-full hover:bg-brand-gold hover:text-brand-dark transition-all duration-500 hover:shadow-lg hover:shadow-brand-gold/25 hover:-translate-y-0.5"
            aria-label="تواصل معنا"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
}
