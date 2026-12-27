# Shared component reference

The examples use `@/` as the `src/` alias. Props listed here are the component
props; native HTML attributes are also available where noted in the source.
Data-bearing components receive values from `src/lib/api` through their page or
section component, not by importing mock JSON.

## UI

- **Alert** — `variant: "info" | "success" | "warning" | "error"`, `children`.
  Example: `<Alert variant="info">This preview does not send submissions.</Alert>`
- **Badge** — `tone?: "neutral" | "signal" | "spark"`, `children`.
  Example: `<Badge tone="signal">Competition</Badge>`
- **Breadcrumbs** — `items: { label: string; href: string }[]`; include the
  current page URL on the last item (it is rendered as the current crumb, not a
  link). It also emits escaped `BreadcrumbList` JSON-LD.
  Example: `<Breadcrumbs items={[{ label: "Events", href: "/events" }, { label: event.title, href: \`/events/${event.slug}\` }]} />`
- **Button** — `variant?: "primary" | "secondary" | "ghost"`, `children`,
  `className?`, plus native button attributes or Next.js Link attributes when
  `href` is supplied.
  Example: `<Button href="/events" variant="primary">Explore events</Button>`
- **Card** — `featured?: boolean`, `className?`, `children`, plus native `div`
  attributes.
  Example: `<Card featured className="p-5">Featured content</Card>`
- **Input**, **Textarea**, **Select** — each requires `id` and `label`, accepts
  `required?`, and supports the native attributes for its HTML element.
  Examples: `<Input id="email" label="Email" type="email" required />`,
  `<Textarea id="message" label="Message" required />`,
  `<Select id="year" label="Year"><option value="">Choose a year</option></Select>`
- **JsonLd** — `data: Record<string, unknown>`. The component serializes JSON
  and escapes `<` before rendering the structured-data script.
  Example: `<JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: siteConfig.fullName }} />`
- **MediaImage** — `alt`, `aspect: "16/9" | "4/3" | "1/1" | "3/4"`,
  `src?`, `priority?`, `sizes?`, `className?`. Uses `next/image` for local
  images and a token-styled, ratio-preserving placeholder otherwise.
  Example: `<MediaImage src={member.photo} alt={member.name} aspect="1/1" />`
- **Modal** — `open`, `onClose`, `title?`, `children`.
  Example: `<Modal open={open} onClose={close} title="Photo">...</Modal>`
- **PageHeader** — `title`, `eyebrow?`, `intro?`, `meta?`, `actions?` (the
  latter three accept `ReactNode`).
  Example: `<PageHeader title="Events" intro="Browse the event archive." />`
- **Pagination** — `currentPage`, `totalPages`, `onPageChange(page)`.
  Example: `<Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />`
- **SearchInput** — `label`, `onChange(value)`, `value?`, `defaultValue?`,
  `placeholder?`, `debounceMs?`.
  Example: `<SearchInput label="Search events" value={query} onChange={setQuery} />`
- **Section** — `children`, `id?`, `title?`, `intro?`,
  `layout?: "stack" | "split"`, `tone?: "default" | "panel"`, `className?`.
  Example: `<Section title="Initiatives">{children}</Section>`
- **Skeleton** — `className?`.
  Example: `<Skeleton className="h-40 w-full" />`
- **Tabs** — `idPrefix`, accessible `label`, `panelId`, `items: { value; label }[]`,
  and optional `defaultValue`, `value`, `onChange(value)`. The matching panel
  uses `id={panelId}`, `role="tabpanel"`, and
  `aria-labelledby={\`${idPrefix}-tab-${value}\`}`.
Example: `<Tabs idPrefix="events-status" label="Filter by event status" panelId="events-panel" items={statusTabs} value={status} onChange={setStatus} />`

## Layout

- **AnnouncementBanner** — `announcements: Announcement[]`.
  Example: `<AnnouncementBanner announcements={announcements} />`
- **Footer** — no props; renders configured, enabled footer navigation.
  Example: `<Footer />`
- **MobileMenu** — `items: NavItem[]`, `open`, `onClose()`,
  `hamburgerRef: RefObject<HTMLButtonElement | null>`, `joinAction?: NavItem`.
  Example: `<MobileMenu items={items} open={open} onClose={close} hamburgerRef={hamburgerRef} />`
- **NavDropdown** — `item: NavItem`, `open`, `onToggle()`, `onClose()`.
  Example: `<NavDropdown item={item} open={open} onToggle={toggle} onClose={close} />`
- **Navbar** — no props; reads the centralized navigation configuration.
  Example: `<Navbar />`

## Sections

- **AcademicYearSwitcher** — `years: AcademicYear[]`, `selectedYear: string`,
  `moduleSlug: string`.
  Example: `<AcademicYearSwitcher years={years} selectedYear={year} moduleSlug={module} />`
- **AchievementCard** — `achievement: Achievement`.
  Example: `<AchievementCard achievement={achievement} />`
- **AchievementPreview** — `achievements: Achievement[]`.
  Example: `<AchievementPreview achievements={featuredAchievements} />`
- **AchievementsExplorer** — `achievements: Achievement[]`,
  `categories: AchievementCategory[]`, `years: string[]`.
  Example: `<AchievementsExplorer achievements={achievements} categories={categories} years={years} />`
- **AdvisorsPreview** — `members: Member[]`.
  Example: `<AdvisorsPreview members={advisors} />`
- **AlumniCard** — `alumni: AlumniProfile`.
  Example: `<AlumniCard alumni={profile} />`
- **AlumniExplorer** — `alumni: AlumniProfile[]`, `departments: string[]`,
  `graduationYears: number[]`.
  Example: `<AlumniExplorer alumni={alumni} departments={departments} graduationYears={years} />`
- **ArticleCard** — `article: Article`, `linkEnabled: boolean`.
  Example: `<ArticleCard article={article} linkEnabled={detailsEnabled} />`
- **EcosystemDiagram** — `nodes: EcosystemNode[]`.
  Example: `<EcosystemDiagram nodes={nodes} />`
- **EcosystemStrip** — `nodes: EcosystemNode[]`.
  Example: `<EcosystemStrip nodes={nodes} />`
- **EventCard** — `event: EventSummary`, `featured?`, `showStatus?`.
  Example: `<EventCard event={event} showStatus />`
- **EventStatusBadge** — `status: EventStatus`.
  Example: `<EventStatusBadge status={event.status} />`
- **EventsExplorer** — `events: EventSummary[]`, `years: string[]`,
  `categories: string[]`.
  Example: `<EventsExplorer events={events} years={years} categories={categories} />`
- **FormShell** — `kind: "join" | "collaborate" | "invite" | "mentor" | "contact"`.
  Example: `<FormShell kind="join" />`
- **GalleryLightbox** — `media: GalleryMedia[]`.
  Example: `<GalleryLightbox media={eventMedia} />`
- **Hero** — `headline: string`, `nextEvent?: Pick<EventSummary, "slug" | "title" | "date">`.
  Example: `<Hero headline={about.headline} nextEvent={upcomingEvents[0]} />`
- **HomeIntroduction** — `intro: string`.
  Example: `<HomeIntroduction intro={about.intro} />`
- **ImpactStats** — `stats: ImpactStat[]`, `showAboutLink?`.
  Example: `<ImpactStats stats={stats} showAboutLink />`
- **InitiativesExplorer** — `initiatives: Initiative[]`, `years: string[]`,
  `detailsEnabled: boolean`.
  Example: `<InitiativesExplorer initiatives={initiatives} years={years} detailsEnabled={detailsEnabled} />`
- **InitiativesSection** — `initiatives: Initiative[]`, `title: string`,
  `showAllLink?`, `showDetailLinks?`.
  Example: `<InitiativesSection initiatives={featured} title="Initiatives" showAllLink />`
- **InsightsExplorer** — `articles: Article[]`, `tags: string[]`,
  `detailsEnabled: boolean`.
  Example: `<InsightsExplorer articles={articles} tags={tags} detailsEnabled={detailsEnabled} />`
- **JourneyTimeline** — `milestones: TimelineMilestone[]`.
  Example: `<JourneyTimeline milestones={milestones} />`
- **MemberCard** — `member: Member`, `profileEnabled: boolean`,
  `moduleName?`, `featured?`.
  Example: `<MemberCard member={member} profileEnabled={profileEnabled} />`
- **RecentEvents** — `events: EventSummary[]`.
  Example: `<RecentEvents events={recentEvents} />`
- **ResourceCard** — `resource: Resource`.
  Example: `<ResourceCard resource={resource} />`
- **ResourcesExplorer** — `resources: Resource[]`.
  Example: `<ResourcesExplorer resources={resources} />`
- **StatCounter** — `value: number`, `suffix?`.
  Example: `<StatCounter value={stat.value} suffix={stat.suffix} />`
- **TeamExplorer** — `years: AcademicYear[]`, `modules: Module[]`,
  `members: Member[]`, `selectedYear: string`, `selectedModule: string`,
  `profileEnabled: boolean`.
  Example: `<TeamExplorer years={years} modules={modules} members={members} selectedYear={year} selectedModule={module} profileEnabled={profileEnabled} />`
- **TeamPreview** — `members: Member[]`.
  Example: `<TeamPreview members={leadership} />`
- **FinalCta** — no props; renders only links whose routes are enabled.
  Example: `<FinalCta />`
- **UpcomingEvents** — `events: EventSummary[]`.
  Example: `<UpcomingEvents events={upcomingEvents} />`
