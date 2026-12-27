import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getEcosystemTopicBySlug, getEcosystemTopics } from "@/lib/api/ecosystem";
import { isRouteEnabled } from "@/lib/config/navigation";
import { requireRoute } from "@/lib/config/route-guard";

type Props = { params: Promise<{ topic: string }> };

export async function generateStaticParams() {
  const topics = await getEcosystemTopics();
  return topics.map((topic) => ({ topic: topic.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic: slug } = await params;
  const topic = await getEcosystemTopicBySlug(slug);
  if (!topic) return { title: "Ecosystem topic not found" };

  return {
    title: topic.title,
    description: topic.summary,
    alternates: { canonical: `/ecosystem/${topic.slug}` },
    openGraph: {
      title: topic.title,
      description: topic.summary,
      url: `/ecosystem/${topic.slug}`,
    },
  };
}

export default async function EcosystemTopicPage({ params }: Props) {
  const { topic: slug } = await params;
  requireRoute(`/ecosystem/${slug}`);
  const [topic, topics] = await Promise.all([getEcosystemTopicBySlug(slug), getEcosystemTopics()]);
  if (!topic) notFound();
  const orderedTopics = [...topics].sort((a, b) => a.stage - b.stage);
  const topicIndex = orderedTopics.findIndex((item) => item.slug === topic.slug);
  const previousTopic = topicIndex > 0 ? orderedTopics[topicIndex - 1] : undefined;
  const nextTopic =
    topicIndex >= 0 && topicIndex < orderedTopics.length - 1
      ? orderedTopics[topicIndex + 1]
      : undefined;
  const relatedLinks = [
    { label: "Events", href: "/events" },
    { label: "Initiatives", href: "/initiatives" },
    { label: "Resources", href: "/resources" },
  ].filter((item) => isRouteEnabled(item.href));

  return (
    <article>
      <PageHeader title={topic.title} eyebrow={`Stage ${topic.stage}`} intro={topic.summary} />
      <div className="container-page py-8">
        <Breadcrumbs
          items={[
            { label: "Ecosystem", href: "/ecosystem" },
            { label: topic.title, href: `/ecosystem/${topic.slug}` },
          ]}
        />
      </div>
      <Section title="What EDC does here" layout="split">
        <div className="space-y-4">
          {topic.body.map((paragraph, index) => (
            <p key={`${topic.slug}-paragraph-${index}`} className="max-w-prose text-ink-600">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>
      {relatedLinks.length > 0 && (
        <Section title="Related links" layout="split">
          <ul className="flex flex-wrap gap-4">
            {relatedLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-small text-signal underline underline-offset-4"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
      {(previousTopic || nextTopic) && (
        <nav
          aria-label="Ecosystem topics"
          className="container-page flex flex-wrap justify-between gap-4 border-t border-line py-8"
        >
          {previousTopic && (
            <div>
              <p className="text-micro text-ink-600">Previous topic</p>
              {isRouteEnabled(`/ecosystem/${previousTopic.slug}`) ? (
                <Link
                  href={`/ecosystem/${previousTopic.slug}`}
                  className="mt-1 inline-flex min-h-11 items-center text-small text-signal underline underline-offset-4"
                >
                  {previousTopic.title}
                </Link>
              ) : (
                <p className="mt-1 text-small text-ink-600">{previousTopic.title}</p>
              )}
            </div>
          )}
          {nextTopic && (
            <div className="ml-auto text-right">
              <p className="text-micro text-ink-600">Next topic</p>
              {isRouteEnabled(`/ecosystem/${nextTopic.slug}`) ? (
                <Link
                  href={`/ecosystem/${nextTopic.slug}`}
                  className="mt-1 inline-flex min-h-11 items-center text-small text-signal underline underline-offset-4"
                >
                  {nextTopic.title}
                </Link>
              ) : (
                <p className="mt-1 text-small text-ink-600">{nextTopic.title}</p>
              )}
            </div>
          )}
        </nav>
      )}
    </article>
  );
}
