import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Article } from "@/types/content";
import { articleCategories, getTeamMemberById } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Tag } from "@/components/ui/Tag";
import { Avatar } from "@/components/ui/Avatar";

interface ArticleCardProps {
  article: Article;
  aspectRatio?: string;
}

export function ArticleCard({ article, aspectRatio = "16 / 10" }: ArticleCardProps) {
  const author = getTeamMemberById(article.authorId);
  const firstCategory = articleCategories.find((c) => c.id === article.categoryIds[0]);

  return (
    <article className="project-card media-hover">
      <Link href={`/journal/${article.slug}`} className="stack-4" style={{ display: "flex", flexDirection: "column" }}>
        <MediaFrame media={article.coverImage} aspectRatio={aspectRatio} />
        <div className="row-wrap" style={{ justifyContent: "space-between" }}>
          {firstCategory && <Tag>{firstCategory.name}</Tag>}
          <span className="type-metadata">
            {formatDate(article.publishedAt)} | {article.readingTime} min read
          </span>
        </div>
        <div className="stack-2">
          <div className="row-between" style={{ alignItems: "flex-start", gap: "var(--space-3)" }}>
            <h3 className="type-card-heading">{article.title}</h3>
            <ArrowUpRight size={17} aria-hidden="true" style={{ color: "var(--color-accent)", flexShrink: 0, marginTop: "3px" }} />
          </div>
          <p className="type-body-small">{article.excerpt}</p>
        </div>
        {author && (
          <div className="row-wrap" style={{ gap: "var(--space-3)", paddingTop: "var(--space-1)" }}>
            <Avatar name={author.name} src={author.portrait.src} size="sm" />
            <span className="type-body-small" style={{ color: "var(--color-text-primary)" }}>
              {author.name}
            </span>
          </div>
        )}
      </Link>
    </article>
  );
}
