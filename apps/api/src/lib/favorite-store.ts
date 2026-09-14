import { getEventByIdOrSlug } from "./event-store.js";
import { prisma } from "./prisma.js";

const globalForFavoriteStore = globalThis as unknown as {
  memoryFavorites?: Set<string>;
};

const hasDatabaseUrl = Boolean(process.env.DATABASE_URL);
const memoryFavorites = globalForFavoriteStore.memoryFavorites ?? new Set<string>();

if (!globalForFavoriteStore.memoryFavorites) {
  globalForFavoriteStore.memoryFavorites = memoryFavorites;
}

export async function getUserFavorites(userId: string) {
  if (!hasDatabaseUrl) {
    const eventIds: string[] = [];
    const prefix = `${userId}:`;
    for (const key of memoryFavorites) {
      if (key.startsWith(prefix)) {
        eventIds.push(key.slice(prefix.length));
      }
    }

    const events = [];
    for (const id of eventIds) {
      const evt = await getEventByIdOrSlug(id);
      if (evt) events.push(evt);
    }
    return events;
  }

  const favorites = await prisma.favorite.findMany({
    where: { userId },
    include: {
      event: {
        include: {
          category: { select: { name: true, slug: true, icon: true } },
          organizer: { select: { fullName: true } }
        }
      }
    }
  });

  return favorites.map((f) => f.event);
}

export async function toggleFavorite(userId: string, eventId: string) {
  const event = await getEventByIdOrSlug(eventId);
  if (!event) throw new Error("EVENT_NOT_FOUND");

  if (!hasDatabaseUrl) {
    const key = `${userId}:${event.id}`;
    if (memoryFavorites.has(key)) {
      memoryFavorites.delete(key);
      return { favorited: false, eventId: event.id };
    } else {
      memoryFavorites.add(key);
      return { favorited: true, eventId: event.id };
    }
  }

  const existing = await prisma.favorite.findUnique({
    where: {
      userId_eventId: { userId, eventId: event.id }
    }
  });

  if (existing) {
    await prisma.favorite.delete({
      where: { userId_eventId: { userId, eventId: event.id } }
    });
    return { favorited: false, eventId: event.id };
  } else {
    await prisma.favorite.create({
      data: { userId, eventId: event.id }
    });
    return { favorited: true, eventId: event.id };
  }
}
