import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

interface SiteFooterProps {
  variant?: "a" | "b" | "c";
}

export function SiteFooter({ variant = "a" }: SiteFooterProps) {
  const year = new Date().getUTCFullYear();

  if (variant === "c") {
    return (
      <footer className="site-footer" data-footer-variant="c">
        <div className="container stack-12">
          <div className="row-between">
            <div className="stack-4" style={{ maxWidth: "36rem" }}>
              <BrandMark />
              <p className="type-display-m">
                Stories filmed with patience, light, and restraint.
              </p>
            </div>
            <Link href="/contact" className="btn btn-primary btn-lg">
              <span>Discuss a film</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="footer-bottom">
            <div className="row-wrap" style={{ gap: "var(--space-6)" }}>
              {siteConfig.primaryNav.map((item) => (
                <Link key={item.href} href={item.href} className="nav-link">
                  {item.label}
                </Link>
              ))}
              <Link href="/style-guide" className="nav-link">
                Style Guide
              </Link>
            </div>
            <p className="type-metadata">
              {year} Slatehouse (Demo Brand). Local build.
            </p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="site-footer" data-footer-variant={variant}>
      <div className="container">
        {variant === "a" && (
          <div
            className="row-between"
            style={{
              paddingBottom: "var(--space-12)",
              marginBottom: "var(--space-12)",
              borderBottom: "1px solid var(--color-border-subtle)",
            }}
          >
            <div className="stack-3" style={{ maxWidth: "42rem" }}>
              <p className="type-eyebrow">New Commissions</p>
              <h2 className="type-display-l">
                Ready for your next <span className="muted-phrase">production?</span>
              </h2>
            </div>
            <Link href="/contact" className="btn btn-primary btn-lg">
              <span>Start a project inquiry</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        )}

        <div className="footer-grid">
          <div className="stack-4">
            <Link href="/" aria-label="Slatehouse home">
              <BrandMark />
            </Link>
            <p className="type-body-small measure">{siteConfig.tagline}</p>
            <div className="stack-2">
              <a href={`mailto:${siteConfig.contactEmail}`} className="editorial-link" style={{ width: "fit-content" }}>
                {siteConfig.contactEmail}
              </a>
              <p className="type-body-small">{siteConfig.phone}</p>
            </div>
          </div>

          <nav className="stack-3" aria-label="Studio navigation">
            <p className="type-metadata">Studio</p>
            <ul className="stack-2" style={{ listStyle: "none" }}>
              <li><Link href="/" className="nav-link">Home 01</Link></li>
              <li><Link href="/home/02" className="nav-link">Home 02</Link></li>
              <li><Link href="/home/03" className="nav-link">Home 03</Link></li>
              <li><Link href="/about" className="nav-link">About</Link></li>
              <li><Link href="/team" className="nav-link">Team</Link></li>
              <li><Link href="/careers" className="nav-link">Careers</Link></li>
              <li><Link href="/contact" className="nav-link">Contact</Link></li>
            </ul>
          </nav>

          <nav className="stack-3" aria-label="Work and system navigation">
            <p className="type-metadata">Archive &amp; System</p>
            <ul className="stack-2" style={{ listStyle: "none" }}>
              <li><Link href="/work" className="nav-link">Work Showcase</Link></li>
              <li><Link href="/work/grid" className="nav-link">Work Index Grid</Link></li>
              <li><Link href="/work/editorial" className="nav-link">Case Stories</Link></li>
              <li><Link href="/services" className="nav-link">Services</Link></li>
              <li><Link href="/journal" className="nav-link">Journal</Link></li>
              <li><Link href="/layouts" className="nav-link">Layout Explorer</Link></li>
              <li><Link href="/style-guide" className="nav-link">Style Guide</Link></li>
              <li><Link href="/licenses" className="nav-link">Licenses</Link></li>
            </ul>
          </nav>

          <div className="stack-4">
            <p className="type-metadata">Studio Dispatch</p>
            <NewsletterForm compact />
          </div>
        </div>

        <div className="footer-bottom">
          <p className="type-metadata">
            {year} Slatehouse. Independent demonstration build.
          </p>
          <div className="row-wrap" style={{ gap: "var(--space-5)" }}>
            <Link href="/changelog" className="type-metadata">
              Changelog
            </Link>
            <Link href="/licenses" className="type-metadata">
              Asset Licenses
            </Link>
            <Link href="/coming-soon" className="type-metadata">
              Coming Soon
            </Link>
            <Link href="/protected" className="type-metadata">
              Protected UI
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
