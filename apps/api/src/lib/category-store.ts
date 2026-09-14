import { type Category } from "@prisma/client";
import { prisma } from "./prisma.js";

export type AppCategory = Category & { _count?: { events: number } };

const globalForCategoryStore = globalThis as unknown as {
  memoryCategories?: Map<string, AppCategory>;
};

const hasDatabaseUrl = Boolean(process.env.DATABASE_URL);
const memoryCategories = globalForCategoryStore.memoryCategories ?? new Map<string, AppCategory>();

if (!globalForCategoryStore.memoryCategories) {
  globalForCategoryStore.memoryCategories = memoryCategories;
  // Seed default memory categories if empty
  const defaultCats: Array<Omit<Category, "createdAt" | "updatedAt">> = [
    {
      id: "cat-1",
      name: "Tech & AI",
      slug: "tech-ai",
      icon: "Cpu",
      description: "Artificial intelligence, software engineering, hardware, and developer conferences."
    },
    {
      id: "cat-2",
      name: "Music & Festivals",
      slug: "music-festivals",
      icon: "Music",
      description: "Live concerts, electronic festivals, acoustic sessions, and musical showcases."
    },
    {
      id: "cat-3",
      name: "Business & Networking",
      slug: "business-networking",
      icon: "Briefcase",
      description: "Founder meetups, venture funding forums, startup pitch nights, and leadership galas."
    },
    {
      id: "cat-4",
      name: "Design & Creative",
      slug: "design-creative",
      icon: "Palette",
      description: "UX/UI design, digital art, motion graphics, and film screenings."
    },
    {
      id: "cat-5",
      name: "Health & Fitness",
      slug: "health-fitness",
      icon: "HeartPulse",
      description: "Wellness retreats, yoga masterclasses, endurance sports, and holistic nutrition."
    },
    {
      id: "cat-6",
      name: "Food & Culinary",
      slug: "food-culinary",
      icon: "Utensils",
      description: "Gourmet tasting menus, sommelier masterclasses, street food galas, and chef showcases."
    }
  ];

  for (const cat of defaultCats) {
    memoryCategories.set(cat.id, {
      ...cat,
      createdAt: new Date(),
      updatedAt: new Date(),
      _count: { events: 2 }
    });
  }
}

export async function listCategories() {
  if (!hasDatabaseUrl) {
    return Array.from(memoryCategories.values());
  }

  const categories = await prisma.category.findMany({
    include: {
      _count: {
        select: { events: true }
      }
    },
    orderBy: { name: "asc" }
  });

  return categories;
}

export async function getCategoryBySlug(slug: string) {
  if (!hasDatabaseUrl) {
    for (const cat of memoryCategories.values()) {
      if (cat.slug === slug) return cat;
    }
    return null;
  }

  return prisma.category.findUnique({
    where: { slug }
  });
}
