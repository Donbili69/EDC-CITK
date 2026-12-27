// This is the only place to add, rename or publish a link.
// Phase 4 flips enabled to true in the same change that adds the page.

export interface NavItem {
  label: string;
  href: string;
  enabled: boolean;
  routeOnly?: boolean;
  children?: NavItem[];
}

const aboutItem: NavItem = {
  label: "About",
  href: "/about",
  enabled: true,
  children: [
    { label: "About EDC", href: "/about", enabled: true },
    { label: "Vision & Mission", href: "/about#vision-mission", enabled: true },
    { label: "Objectives", href: "/about#objectives", enabled: true },
    { label: "Our Journey", href: "/about#journey", enabled: true },
  ],
};

const eventsItem: NavItem = {
  label: "Events",
  href: "/events",
  enabled: true,
  children: [
    { label: "All events", href: "/events", enabled: true },
    { label: "Upcoming Events", href: "/events?status=upcoming", enabled: true },
    { label: "Past Events", href: "/events?status=past", enabled: true },
  ],
};

const initiativesItem: NavItem = {
  label: "Initiatives",
  href: "/initiatives",
  enabled: true,
  children: [
    {
      label: "Initiative detail route",
      href: "/initiatives/[slug]",
      enabled: false,
      routeOnly: true,
    },
  ],
};

const ecosystemItem: NavItem = {
  label: "Ecosystem",
  href: "/ecosystem",
  enabled: false,
  children: [
    { label: "Students", href: "/ecosystem/students", enabled: false },
    { label: "Ideas & Innovation", href: "/ecosystem/ideas-innovation", enabled: false },
    { label: "Mentorship", href: "/ecosystem/mentorship", enabled: false },
    { label: "Industry Connect", href: "/ecosystem/industry-connect", enabled: false },
    { label: "Alumni", href: "/ecosystem/alumni", enabled: false },
    { label: "Entrepreneurship", href: "/ecosystem/entrepreneurship", enabled: false },
  ],
};

const teamItem: NavItem = {
  label: "Team",
  href: "/team",
  enabled: false,
  children: [
    { label: "Faculty Mentors", href: "/team#faculty-mentors", enabled: false },
    { label: "Club's Advisors", href: "/team#advisors", enabled: false },
    { label: "Chief & Asst. Chief Convener", href: "/team#chief-conveners", enabled: false },
    { label: "Core Body - Conveners", href: "/team#conveners", enabled: false },
    { label: "Teams - Incharges & Coordinators", href: "/team#teams", enabled: false },
    {
      label: "Team profile route",
      href: "/team/[id]",
      enabled: false,
      routeOnly: true,
    },
  ],
};

const achievementsItem: NavItem = {
  label: "Achievements",
  href: "/achievements",
  enabled: false,
};

const connectItem: NavItem = {
  label: "Connect",
  href: "/connect",
  enabled: false,
  children: [
    { label: "Join EDC", href: "/connect/join", enabled: false },
    { label: "Collaborate With EDC", href: "/connect/collaborate", enabled: false },
    { label: "Invite EDC", href: "/connect/invite", enabled: false },
    { label: "Become a Mentor", href: "/connect/mentor", enabled: false },
    { label: "Contact Us", href: "/connect/contact", enabled: false },
  ],
};

const alumniItem: NavItem = {
  label: "Alumni",
  href: "/alumni",
  enabled: false,
  children: [
    {
      label: "Alumni profile route",
      href: "/alumni/[id]",
      enabled: false,
      routeOnly: true,
    },
  ],
};

const resourcesItem: NavItem = {
  label: "Resources",
  href: "/resources",
  enabled: false,
};

const insightsItem: NavItem = {
  label: "Insights",
  href: "/insights",
  enabled: false,
  children: [
    {
      label: "Article route",
      href: "/insights/[slug]",
      enabled: false,
      routeOnly: true,
    },
  ],
};

const galleryItem: NavItem = {
  label: "Gallery",
  href: "/gallery",
  enabled: false,
  children: [
    {
      label: "Gallery year route",
      href: "/gallery/[year]",
      enabled: false,
      routeOnly: true,
    },
    {
      label: "Gallery event route",
      href: "/gallery/[year]/[eventSlug]",
      enabled: false,
      routeOnly: true,
    },
  ],
};

export const mainNav: NavItem[] = [
  aboutItem,
  eventsItem,
  initiativesItem,
  ecosystemItem,
  teamItem,
  achievementsItem,
  connectItem,
];

export const joinAction: NavItem = {
  label: "Join EDC",
  href: "/connect/join",
  enabled: false,
};

export const footerGroups: { title: string; items: NavItem[] }[] = [
  {
    title: "Explore",
    items: [aboutItem, eventsItem, initiativesItem, ecosystemItem, resourcesItem, insightsItem],
  },
  {
    title: "People",
    items: [teamItem, alumniItem, achievementsItem, galleryItem],
  },
  {
    title: "Connect",
    items: [connectItem],
  },
];

export function visibleItems(items: NavItem[]): NavItem[] {
  return items.flatMap((item) => {
    if (!item.enabled) return [];

    if (item.children) {
      const children = item.children.filter((child) => child.enabled && !child.routeOnly);
      if (children.length === 0) return [{ ...item, children: undefined }];
      return [{ ...item, children }];
    }

    return [item];
  });
}

function routePath(href: string): string {
  return href.split(/[?#]/, 1)[0] ?? "/";
}

function allItems(items: NavItem[]): NavItem[] {
  return items.flatMap((item) => [item, ...(item.children ? allItems(item.children) : [])]);
}

export function isRouteEnabled(href: string): boolean {
  const path = routePath(href);
  if (path === "/") return true;

  const configItems = [
    ...allItems(mainNav),
    joinAction,
    ...footerGroups.flatMap((group) => allItems(group.items)),
  ];

  return configItems.some((item) => item.enabled && routePath(item.href) === path);
}

export function getEnabledPaths(): string[] {
  const configItems = [
    ...allItems(mainNav),
    joinAction,
    ...footerGroups.flatMap((group) => allItems(group.items)),
  ];

  return Array.from(
    new Set([
      "/",
      ...configItems
        .filter((item) => item.enabled && !item.routeOnly)
        .map((item) => routePath(item.href)),
    ]),
  );
}
