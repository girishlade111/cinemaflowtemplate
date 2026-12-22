import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import {
  articleCategories,
  getPublishedArticles,
  getArticleBySlug,
  getTeamMemberById,
} from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Tag } from "@/components/ui/Tag";
import { Avatar } from "@/components/ui/Avatar";
import { ArticleCard } from "@/components/journal/ArticleCard";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

export async function generateStaticParams() {
  return getPublishedArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.seoTitle,
    description: article.seoDescription,
    openGraph: { images: [article.ogImage] },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const author = getTeamMemberById(article.authorId);
  const all = getPublishedArticles();
  const related = all.filter((a) => article.relatedArticleIds.includes(a.id));

  return (
    <>
      <article className="section">
        <div className="container-narrow stack-8">
          <Link href="/journal" className="editorial-link" style={{ width: "fit-content" }}>
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to journal</span>
          </Link>

          <div className="row-wrap" style={{ gap: "var(--space-2)" }}>
            {article.categoryIds.map((catId) => {
              const cat = articleCategories.find((c) => c.id === catId);
              return cat ? (
                <Link key={catId} href={`/journal/category/${cat.slug}`}>
                  <Tag variant="accent">{cat.name}</Tag>
                </Link>
              ) : null;
            })}
            <span className="type-metadata">
              {formatDate(article.publishedAt)} | {article.readingTime} min read
            </span>
          </div>

          <div className="stack-4">
            <h1 className="type-display-l">{article.title}</h1>
            <p className="type-body-large">{article.subtitle}</p>
          </div>

          {author && (
            <Link href={`/team/${author.slug}`} className="row-wrap" style={{ gap: "var(--space-3)", paddingBlock: "var(--space-4)", borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)" }}>
              <Avatar name={author.name} src={author.portrait.src} size="md" />
              <div className="stack-2" style={{ gap: "0.1rem" }}>
                <span style={{ fontWeight: 600, fontSize: "var(--text-body-small)" }}>{author.name}</span>
                <span className="type-metadata">{author.role}</span>
              </div>
            </Link>
          )}

          <MediaFrame media={article.coverImage} aspectRatio="16 / 10" priority />

          <div className="article-prose">
            {article.body.map((block, idx) => {
              if (block.type === "heading") return <h2 key={idx}>{block.text}</h2>;
              if (block.type === "paragraph") return <p key={idx}>{block.text}</p>;
              if (block.type === "quote") {
                return (
                  <blockquote key={idx}>
                    <p>&ldquo;{block.text}&rdquo;</p>
                    {block.attribution && (
                      <footer className="type-metadata" style={{ marginTop: "var(--space-3)" }}>
                        {block.attribution}
                      </footer>
                    )}
                  </blockquote>
                );
              }
              if (block.type === "list" && block.items) {
                return (
                  <ul key={idx}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              }
              if (block.type === "image" && block.image) {
                return <MediaFrame key={idx} media={block.image} aspectRatio="16 / 10" showCaption />;
              }
              return null;
            })}
          </div>

          <div className="surface-card stack-4" style={{ padding: "var(--space-6)", marginTop: "var(--space-6)" }}>
            <h2 className="type-card-heading">Production Dispatch</h2>
            <p className="type-body-small">Receive occasional notes on cinema lighting, finishing pipelines, and location logistics.</p>
            <NewsletterForm />
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section section-subtle">
          <div className="container stack-10">
            <h2 className="type-display-m">Related essays</h2>
            <div className="cards-2">
              {related.map((item) => (
                <ArticleCard key={item.id} article={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
