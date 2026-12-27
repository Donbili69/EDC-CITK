import Link from "next/link";
import type { Article } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { MediaImage } from "@/components/ui/MediaImage";
import { formatDate } from "@/lib/utils/format";

interface ArticleCardProps {
  article: Article;
  linkEnabled: boolean;
}

export function ArticleCard({ article, linkEnabled }: ArticleCardProps) {
  return (
    <Card className="h-full p-4">
      <MediaImage
        src={article.coverImage}
        alt={`Cover image for ${article.title}`}
        aspect="16/9"
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      />
      <h3 className="mt-4 text-display-md font-medium">
        {linkEnabled ? (
          <Link
            href={`/insights/${article.slug}`}
            className="inline-flex min-h-11 items-center underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
          >
            {article.title}
          </Link>
        ) : (
          article.title
        )}
      </h3>
      <p className="mt-2 text-small text-ink-600">{article.excerpt}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {article.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>
      <p className="mt-4 text-micro text-ink-600">
        <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        {" · "}
        {article.readingMinutes} min read
      </p>
    </Card>
  );
}
