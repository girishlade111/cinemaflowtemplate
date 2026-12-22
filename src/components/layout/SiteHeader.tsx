"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { LinkButton } from "@/components/ui/Button";

export interface HeaderProps {
  variant?: "a" | "b" | "c";
  forceStatic?: boolean;
}

export function SiteHeader({ variant = "a", forceStatic = false }: HeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className="site-header"
        style={forceStatic ? { position: "relative", zIndex: "var(--z-base)" } : undefined}
        data-header-variant={variant}
      >
        <div className="container site-header-inner">
          {variant === "b" ? (
            <>
              <nav className="desktop-nav" aria-label="Primary left navigation">
                {siteConfig.primaryNav.slice(0, 3).map((item) => {
                  const active =
                    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="nav-link"
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
              <Link href="/" aria-label="Slatehouse home">
                <BrandMark />
              </Link>
              <div className="header-actions">
                <nav className="desktop-nav" aria-label="Primary right navigation">
                  {siteConfig.primaryNav.slice(3).map((item) => {
                    const active = pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="nav-link"
                        aria-current={active ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
                <button
                  ref={triggerRef}
                  type="button"
                  className="btn btn-icon"
                  aria-label="Open full navigation menu"
                  aria-expanded={menuOpen}
                  aria-controls="expanded-navigation-drawer"
                  onClick={() => setMenuOpen(true)}
                >
                  <Menu size={18} aria-hidden="true" />
                </button>
              </div>
            </>
          ) : (
            <>
              <Link href="/" aria-label="Slatehouse home">
                <BrandMark />
              </Link>

              {variant === "a" && (
                <nav className="desktop-nav" aria-label="Primary navigation">
                  {siteConfig.primaryNav.map((item) => {
                    const active =
                      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="nav-link"
                        aria-current={active ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
              )}

              <div className="header-actions">
                <LinkButton
                  href="/contact"
                  variant={variant === "c" ? "secondary" : "primary"}
                  size="sm"
                  className="header-cta"
                >
                  <span>Start a project</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </LinkButton>
                <button
                  ref={triggerRef}
                  type="button"
                  className="btn btn-icon"
                  aria-label="Open full navigation menu"
                  aria-expanded={menuOpen}
                  aria-controls="expanded-navigation-drawer"
                  onClick={() => setMenuOpen(true)}
                >
                  <Menu size={18} aria-hidden="true" />
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      {menuOpen && (
        <div
          id="expanded-navigation-drawer"
          className="nav-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Full site navigation"
        >
          <div className="container">
            <div className="nav-drawer-header">
              <Link href="/" onClick={() => setMenuOpen(false)} aria-label="Slatehouse home">
                <BrandMark />
              </Link>
              <button
                ref={closeRef}
                type="button"
                className="btn btn-icon"
                aria-label="Close navigation menu"
                onClick={() => {
                  setMenuOpen(false);
                  triggerRef.current?.focus();
                }}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="nav-drawer-grid">
              <nav className="nav-drawer-primary" aria-label="Main studio destinations">
                <p className="type-eyebrow" style={{ marginBottom: "var(--space-2)" }}>
                  Primary
                </p>
                {siteConfig.primaryNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="nav-drawer-biglink"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  className="nav-drawer-biglink"
                  style={{ color: "var(--color-accent)" }}
                  onClick={() => setMenuOpen(false)}
                >
                  Contact
                </Link>
              </nav>

              <nav className="stack-3" aria-label="Page variants and company routes">
                <p className="type-eyebrow">Variants &amp; Company</p>
                <ul className="stack-2" style={{ listStyle: "none" }}>
                  {siteConfig.secondaryNav.slice(0, 10).map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="nav-link"
                        onClick={() => setMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="stack-6">
                <nav className="stack-3" aria-label="Documentation and utility routes">
                  <p className="type-eyebrow">System &amp; Utility</p>
                  <ul className="stack-2" style={{ listStyle: "none" }}>
                    {siteConfig.secondaryNav.slice(10).map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="nav-link"
                          onClick={() => setMenuOpen(false)}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="stack-2" style={{ paddingTop: "var(--space-4)", borderTop: "1px solid var(--color-border)" }}>
                  <p className="type-metadata">Studio inquiries (demo)</p>
                  <a href={`mailto:${siteConfig.contactEmail}`} className="editorial-link">
                    {siteConfig.contactEmail}
                  </a>
                  <p className="type-body-small">{siteConfig.phone}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
