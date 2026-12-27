import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { MediaImage } from "@/components/ui/MediaImage";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getArticleBySlug, getArticles, getRelatedArticles } from "@/lib/api/articles";
import { requireRoute } from "@/lib/config/route-guard";
import { siteConfig } from "@/lib/config/site";
import { formatDate } from "@/lib/utils/format";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article not found" };

  const description = article.excerpt.slice(0, 160);
  const url = `/insights/${article.slug}`;
  return {
    title: article.title,
    description,
    alternates: { canonical: url },
    openGraph: { title: article.title, description, url, type: "article" },
  };
}

export default async function ArticlePage({ params }: Props) {
  requireRoute("/insights/[slug]");
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();
  const relatedArticles = await getRelatedArticles(article.slug, 3);
  const canonicalUrl = new URL(`/insights/${article.slug}`, siteConfig.url).toString();

  return (
    <article>
      <PageHeader title={article.title} eyebrow="Insights" intro={article.excerpt} />
      <div className="container-page py-8">
        <Breadcrumbs
          items={[
            { label: "Insights", href: "/insights" },
            { label: article.title, href: `/insights/${article.slug}` },
          ]}
        />
        <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-small text-ink-600">
          <div>
            <dt className="sr-only">Author</dt>
            <dd>{article.author}</dd>
          </div>
          <div>
            <dt className="sr-only">Published</dt>
            <dd>
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            </dd>
          </div>
          <div>
            <dt className="sr-only">Reading time</dt>
            <dd>{article.readingMinutes} min read</dd>
          </div>
        </dl>
        <MediaImage
          src={article.coverImage}
          alt={`Cover image for ${article.title}`}
          aspect="16/9"
          className="mt-8 max-w-4xl"
          sizes="(min-width: 1024px) 896px, 100vw"
        />
        <div className="mt-8 max-w-prose space-y-5">
          {article.body.map((paragraph, index) => (
            <p key={`${article.slug}-paragraph-${index}`} className="text-ink-600">
              {paragraph}
            </p>
          ))}
        </div>
        <ul aria-label="Article topics" className="mt-8 flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <li key={tag} className="border border-line px-3 py-1 text-micro">
              {tag}
            </li>
          ))}
        </ul>
      </div>
      {relatedArticles.length > 0 && (
        <Section title="Related articles">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((relatedArticle) => (
              <li key={relatedArticle.slug}>
                <ArticleCard article={relatedArticle} linkEnabled />
              </li>
            ))}
          </ul>
        </Section>
      )}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.publishedAt,
          author: { "@type": "Person", name: article.author },
          mainEntityOfPage: canonicalUrl,
          publisher: { "@type": "Organization", name: siteConfig.name },
          ...(article.coverImage
            ? { image: new URL(article.coverImage, siteConfig.url).toString() }
            : {}),
        }}
      />
    </article>
  );
}
