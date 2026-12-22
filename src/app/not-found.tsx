import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: "72vh", display: "flex", alignItems: "center" }}>
      <div className="container stack-8" style={{ maxWidth: "48rem" }}>
        <p className="type-eyebrow">Error 404</p>
        <h1 className="type-display-xl">
          Frame not <span className="muted-phrase">in the reel.</span>
        </h1>
        <p className="type-body-large measure">
          The route you requested does not exist or has been moved from this production archive.
        </p>
        <div className="row-wrap" style={{ gap: "var(--space-4)" }}>
          <Link href="/" className="btn btn-primary btn-lg">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Return home</span>
          </Link>
          <Link href="/work" className="btn btn-secondary btn-lg">
            <span>Browse selected work</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/contact" className="editorial-link">
            Contact studio
          </Link>
        </div>
      </div>
    </section>
  );
}
