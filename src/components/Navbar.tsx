"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import clsx from "clsx";
import { useTranslate } from "@/locales";
import BrandMark from "./brand-mark";
import LanguageSwitcher from "./language-switcher";

const sectionIds = ["home", "tjanster", "projekt", "om-mig", "kontakt"];

export default function Navbar() {
  const { t } = useTranslate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [activeId, setActiveId] = useState<string>("home");

  const navLinks = [
    { id: "home", label: t("nav.home") },
    { id: "projekt", label: t("nav.projects") },
    { id: "tjanster", label: t("nav.services") },
    { id: "om-mig", label: t("nav.about") },
    { id: "kontakt", label: t("nav.contact") },
  ];

  // Markera länken för sektionen som visas.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-0 z-50 border-b border-sand/75 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-17 max-w-[84rem] items-center justify-between gap-2 px-5 sm:px-8">
        <BrandMark />

        <div className="hidden md:flex items-center gap-5 lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={`/#${link.id}`}
              className={clsx(
                "relative inline-flex min-h-11 items-center text-sm font-medium transition-colors",
                activeId === link.id
                  ? "text-sage"
                  : "text-ink hover:text-sage",
              )}
            >
              {link.label}
              <span
                className={clsx(
                  "absolute inset-x-0 bottom-1 h-0.5 bg-sage transition-transform origin-left",
                  activeId === link.id ? "scale-x-100" : "scale-x-0",
                )}
              />
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <LanguageSwitcher />
        </div>

        <div className="md:hidden flex items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={t(isMobileMenuOpen ? "nav.closeMenu" : "nav.openMenu")}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-sand"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={
                  isMobileMenuOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={clsx(
          "md:hidden",
          !isMobileMenuOpen && "hidden",
        )}
      >
        <div className="flex flex-col px-6 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={`/#${link.id}`}
              onClick={() => setIsMobileMenuOpen(false)}
              className={clsx(
                "py-3 text-base font-medium border-b border-sand last:border-0",
                activeId === link.id ? "text-sage" : "text-ink",
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
