import { EventStatus, Prisma, type Event } from "@prisma/client";
import { prisma } from "./prisma.js";

export type EventWithRelations = Event & {
  category?: { id: string; name: string; slug: string; icon: string };
  organizer?: { id: string; fullName: string; email: string; avatarUrl: string | null; bio: string | null };
};

const globalForEventStore = globalThis as unknown as {
  memoryEvents?: Map<string, EventWithRelations>;
};

const hasDatabaseUrl = Boolean(process.env.DATABASE_URL);
const memoryEvents = globalForEventStore.memoryEvents ?? new Map<string, EventWithRelations>();

if (!globalForEventStore.memoryEvents) {
  globalForEventStore.memoryEvents = memoryEvents;

  // Initialize seed memory events for fallback mode
  const initialEvents: EventWithRelations[] = [
    {
      id: "evt-1",
      title: "Global AI & Tech Summit 2026",
      slug: "global-ai-tech-summit-2026",
      shortDescription: "Join 500+ tech leaders exploring LLMs, agentic AI, and scalable cloud architectures.",
      description:
        "The premier gathering for developers, AI researchers, and engineering executives. Featuring 3 days of keynotes, hands-on workshops, and exclusive networking sessions in Silicon Valley.",
      categoryId: "cat-1",
      startDate: new Date("2026-10-15T09:00:00Z"),
      endDate: new Date("2026-10-17T18:00:00Z"),
      location: "San Francisco, CA",
      venueName: "Silicon Valley Convention Center",
      isVirtual: false,
      virtualLink: null,
      price: new Prisma.Decimal(149.0),
      capacity: 500,
      availableSpots: 342,
      status: EventStatus.PUBLISHED,
      thumbnailUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
      imageUrls: ["https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80"],
      organizerId: "org-1",
      tags: ["AI", "Machine Learning", "Cloud", "Developer"],
      createdAt: new Date(),
      updatedAt: new Date(),
      category: { id: "cat-1", name: "Tech & AI", slug: "tech-ai", icon: "Cpu" },
      organizer: { id: "org-1", fullName: "Sarah Jenkins", email: "organizer@techconf.org", avatarUrl: null, bio: "Senior Event Producer" }
    },
    {
      id: "evt-2",
      title: "Neon Nights Electronic Music Festival",
      slug: "neon-nights-electronic-music-festival",
      shortDescription: "An immersive multi-stage audio-visual festival under the coastal skyline.",
      description:
        "Experience world-renowned electronic DJs, 3D laser visual shows, and high-energy music stages. Food trucks, VIP lounges, and art installations throughout the festival venue.",
      categoryId: "cat-2",
      startDate: new Date("2026-11-05T18:00:00Z"),
      endDate: new Date("2026-11-06T04:00:00Z"),
      location: "Miami, FL",
      venueName: "Downtown Waterfront Park",
      isVirtual: false,
      virtualLink: null,
      price: new Prisma.Decimal(89.0),
      capacity: 1200,
      availableSpots: 850,
      status: EventStatus.PUBLISHED,
      thumbnailUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=80",
      imageUrls: ["https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=80"],
      organizerId: "org-1",
      tags: ["EDM", "Festival", "Live Music"],
      createdAt: new Date(),
      updatedAt: new Date(),
      category: { id: "cat-2", name: "Music & Festivals", slug: "music-festivals", icon: "Music" },
      organizer: { id: "org-1", fullName: "Sarah Jenkins", email: "organizer@techconf.org", avatarUrl: null, bio: "Senior Event Producer" }
    },
    {
      id: "evt-3",
      title: "Venture Capital & Founder Forum",
      slug: "venture-capital-founder-forum",
      shortDescription: "Connect with angel investors, VC partners, and high-growth startup founders.",
      description:
        "An exclusive pitch & networking session connecting early-stage founders with top venture funds. Includes live pitch reviews, fireside chats, and structured speed-networking.",
      categoryId: "cat-3",
      startDate: new Date("2026-09-28T14:00:00Z"),
      endDate: new Date("2026-09-28T20:00:00Z"),
      location: "New York, NY",
      venueName: "Innovation Hub Manhattan",
      isVirtual: false,
      virtualLink: null,
      price: new Prisma.Decimal(0.0),
      capacity: 250,
      availableSpots: 48,
      status: EventStatus.PUBLISHED,
      thumbnailUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&q=80",
      imageUrls: ["https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&q=80"],
      organizerId: "org-1",
      tags: ["Startups", "Venture Capital", "Free"],
      createdAt: new Date(),
      updatedAt: new Date(),
      category: { id: "cat-3", name: "Business & Networking", slug: "business-networking", icon: "Briefcase" },
      organizer: { id: "org-1", fullName: "Sarah Jenkins", email: "organizer@techconf.org", avatarUrl: null, bio: "Senior Event Producer" }
    },
    {
      id: "evt-4",
      title: "Modern UX/UI & Product Design Expo",
      slug: "modern-ux-ui-product-design-expo",
      shortDescription: "Explore design systems, micro-interactions, and AI-driven UI workflows.",
      description:
        "Elevate your design practice with masterclasses led by principal designers from top tech products. Learn design systems, Figma workflows, and motion design.",
      categoryId: "cat-4",
      startDate: new Date("2026-10-02T10:00:00Z"),
      endDate: new Date("2026-10-03T17:00:00Z"),
      location: "Austin, TX",
      venueName: "Austin Design Center",
      isVirtual: false,
      virtualLink: null,
      price: new Prisma.Decimal(45.0),
      capacity: 300,
      availableSpots: 120,
      status: EventStatus.PUBLISHED,
      thumbnailUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1200&q=80",
      imageUrls: ["https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1200&q=80"],
      organizerId: "org-1",
      tags: ["UX", "UI", "Design Systems"],
      createdAt: new Date(),
      updatedAt: new Date(),
      category: { id: "cat-4", name: "Design & Creative", slug: "design-creative", icon: "Palette" },
      organizer: { id: "org-1", fullName: "Sarah Jenkins", email: "organizer@techconf.org", avatarUrl: null, bio: "Senior Event Producer" }
    }
  ];

  for (const evt of initialEvents) {
    memoryEvents.set(evt.id, evt);
  }
}

export type EventFilterParams = {
  q?: string;
  category?: string;
  priceType?: "all" | "free" | "paid";
  status?: EventStatus;
  organizerId?: string;
};

export async function listEvents(filters?: EventFilterParams) {
  if (!hasDatabaseUrl) {
    let result = Array.from(memoryEvents.values());

    if (filters?.status) {
      result = result.filter((e) => e.status === filters.status);
    } else {
      // By default for public list, only show published
      result = result.filter((e) => e.status === EventStatus.PUBLISHED || Boolean(filters?.organizerId));
    }

    if (filters?.category) {
      result = result.filter((e) => e.category?.slug === filters.category || e.categoryId === filters.category);
    }

    if (filters?.priceType === "free") {
      result = result.filter((e) => Number(e.price) === 0);
    } else if (filters?.priceType === "paid") {
      result = result.filter((e) => Number(e.price) > 0);
    }

    if (filters?.q) {
      const qLower = filters.q.toLowerCase();
      result = result.filter(
        (e) =>
          e.title.toLowerCase().includes(qLower) ||
          e.description.toLowerCase().includes(qLower) ||
          e.location.toLowerCase().includes(qLower) ||
          e.venueName.toLowerCase().includes(qLower) ||
          e.tags.some((t) => t.toLowerCase().includes(qLower))
      );
    }

    return result.sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  }

  const where: Prisma.EventWhereInput = {};

  if (filters?.status) {
    where.status = filters.status;
  } else if (!filters?.organizerId) {
    where.status = EventStatus.PUBLISHED;
  }

  if (filters?.organizerId) {
    where.organizerId = filters.organizerId;
  }

  if (filters?.category) {
    where.category = {
      OR: [{ slug: filters.category }, { id: filters.category }]
    };
  }

  if (filters?.priceType === "free") {
    where.price = 0;
  } else if (filters?.priceType === "paid") {
    where.price = { gt: 0 };
  }

  if (filters?.q) {
    where.OR = [
      { title: { contains: filters.q, mode: "insensitive" } },
      { description: { contains: filters.q, mode: "insensitive" } },
      { location: { contains: filters.q, mode: "insensitive" } },
      { venueName: { contains: filters.q, mode: "insensitive" } }
    ];
  }

  const events = await prisma.event.findMany({
    where,
    include: {
      category: { select: { id: true, name: true, slug: true, icon: true } },
      organizer: { select: { id: true, fullName: true, email: true, avatarUrl: true, bio: true } }
    },
    orderBy: { startDate: "asc" }
  });

  return events;
}

export async function getEventByIdOrSlug(idOrSlug: string) {
  if (!hasDatabaseUrl) {
    for (const evt of memoryEvents.values()) {
      if (evt.id === idOrSlug || evt.slug === idOrSlug) return evt;
    }
    return null;
  }

  const event = await prisma.event.findFirst({
    where: {
      OR: [{ id: idOrSlug }, { slug: idOrSlug }]
    },
    include: {
      category: { select: { id: true, name: true, slug: true, icon: true } },
      organizer: { select: { id: true, fullName: true, email: true, avatarUrl: true, bio: true } }
    }
  });

  return event;
}

export async function createEvent(input: {
  title: string;
  description: string;
  shortDescription: string;
  categoryId: string;
  startDate: Date;
  endDate: Date;
  location: string;
  venueName: string;
  isVirtual?: boolean;
  virtualLink?: string;
  price: number;
  capacity: number;
  thumbnailUrl: string;
  imageUrls?: string[];
  tags?: string[];
  organizerId: string;
  status?: EventStatus;
}) {
  const slug = input.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") + `-${Date.now().toString().slice(-4)}`;

  if (!hasDatabaseUrl) {
    const id = `evt-${Date.now()}`;
    const newEvt: EventWithRelations = {
      id,
      title: input.title,
      slug,
      description: input.description,
      shortDescription: input.shortDescription,
      categoryId: input.categoryId,
      startDate: new Date(input.startDate),
      endDate: new Date(input.endDate),
      location: input.location,
      venueName: input.venueName,
      isVirtual: input.isVirtual ?? false,
      virtualLink: input.virtualLink ?? null,
      price: new Prisma.Decimal(input.price),
      capacity: input.capacity,
      availableSpots: input.capacity,
      status: input.status ?? EventStatus.PUBLISHED,
      thumbnailUrl: input.thumbnailUrl,
      imageUrls: input.imageUrls ?? [input.thumbnailUrl],
      organizerId: input.organizerId,
      tags: input.tags ?? [],
      createdAt: new Date(),
      updatedAt: new Date(),
      category: { id: input.categoryId, name: "General", slug: "general", icon: "Calendar" }
    };
    memoryEvents.set(id, newEvt);
    return newEvt;
  }

  const created = await prisma.event.create({
    data: {
      title: input.title,
      slug,
      description: input.description,
      shortDescription: input.shortDescription,
      categoryId: input.categoryId,
      startDate: new Date(input.startDate),
      endDate: new Date(input.endDate),
      location: input.location,
      venueName: input.venueName,
      isVirtual: input.isVirtual ?? false,
      virtualLink: input.virtualLink,
      price: input.price,
      capacity: input.capacity,
      availableSpots: input.capacity,
      status: input.status ?? EventStatus.PUBLISHED,
      thumbnailUrl: input.thumbnailUrl,
      imageUrls: input.imageUrls ?? [input.thumbnailUrl],
      organizerId: input.organizerId,
      tags: input.tags ?? []
    },
    include: {
      category: true,
      organizer: true
    }
  });

  return created;
}

export async function updateEvent(
  id: string,
  input: Partial<{
    title: string;
    description: string;
    shortDescription: string;
    categoryId: string;
    startDate: Date;
    endDate: Date;
    location: string;
    venueName: string;
    isVirtual: boolean;
    virtualLink: string;
    price: number;
    capacity: number;
    availableSpots: number;
    thumbnailUrl: string;
    imageUrls: string[];
    tags: string[];
    status: EventStatus;
  }>
) {
  if (!hasDatabaseUrl) {
    const existing = memoryEvents.get(id);
    if (!existing) return null;

    const updated: EventWithRelations = {
      ...existing,
      ...input,
      price: input.price !== undefined ? new Prisma.Decimal(input.price) : existing.price,
      startDate: input.startDate ? new Date(input.startDate) : existing.startDate,
      endDate: input.endDate ? new Date(input.endDate) : existing.endDate,
      updatedAt: new Date()
    };
    memoryEvents.set(id, updated);
    return updated;
  }

  const updated = await prisma.event.update({
    where: { id },
    data: input,
    include: {
      category: true,
      organizer: true
    }
  });

  return updated;
}

export async function deleteEvent(id: string) {
  if (!hasDatabaseUrl) {
    return memoryEvents.delete(id);
  }

  await prisma.event.delete({
    where: { id }
  });

  return true;
}

export async function updateEventCapacityAndSpots(id: string, deltaAvailable: number) {
  if (!hasDatabaseUrl) {
    const evt = memoryEvents.get(id);
    if (!evt) return null;
    const newSpots = Math.max(0, evt.availableSpots + deltaAvailable);
    evt.availableSpots = newSpots;
    memoryEvents.set(id, evt);
    return evt;
  }

  const evt = await prisma.event.findUnique({ where: { id } });
  if (!evt) return null;

  const newSpots = Math.max(0, evt.availableSpots + deltaAvailable);
  return prisma.event.update({
    where: { id },
    data: { availableSpots: newSpots }
  });
}
