import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import {
  articleCategories,
  getArticleCategoryBySlug,
  getArticlesByCategory,
} from "@/lib/content";
import { ArticleCard } from "@/components/journal/ArticleCard";

export async function generateStaticParams() {
  return articleCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getArticleCategoryBySlug(slug);
  if (!category) return { title: "Category Not Found" };
  return {
    title: `${category.name} | Journal Category`,
    description: category.description,
  };
}

export default async function JournalCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getArticleCategoryBySlug(slug);
  if (!category) notFound();

  const items = getArticlesByCategory(slug);

  return (
    <section className="section">
      <div className="container stack-10">
        <div className="stack-4" style={{ maxWidth: "46rem" }}>
          <Link href="/journal" className="editorial-link" style={{ width: "fit-content" }}>
            <ArrowLeft size={14} aria-hidden="true" />
            <span>All journal essays</span>
          </Link>
          <p className="type-eyebrow">Category Archive</p>
          <h1 className="type-display-l">{category.name}</h1>
          <p className="type-body-large">{category.description}</p>
        </div>

        <div className="row-wrap" style={{ gap: "var(--space-2)" }}>
          {articleCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/journal/category/${cat.slug}`}
              className={`btn btn-sm ${cat.slug === slug ? "btn-primary" : "btn-secondary"}`}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {items.length === 0 ? (
          <div className="surface-card" style={{ padding: "var(--space-10)" }}>
            <p className="type-body">No published articles exist in this category yet.</p>
          </div>
        ) : (
          <div className="cards-3">
            {items.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
