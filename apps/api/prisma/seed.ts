import { PrismaClient, UserRole, UserStatus, EventStatus, ReservationStatus, PaymentStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting Event Platform Database Seeding...");

  // 1. Password Hashes
  const adminPasswordHash = await bcrypt.hash("Admin12345!", 10);
  const organizerPasswordHash = await bcrypt.hash("Organizer123!", 10);
  const userPasswordHash = await bcrypt.hash("User12345!", 10);

  // 2. Users
  const admin = await prisma.user.upsert({
    where: { email: "admin@eventflow.com" },
    update: {},
    create: {
      fullName: "Platform Admin",
      email: "admin@eventflow.com",
      phone: "+1-800-555-0199",
      passwordHash: adminPasswordHash,
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE,
      bio: "Chief Operations & Event Quality Director."
    }
  });

  const organizer = await prisma.user.upsert({
    where: { email: "organizer@techconf.org" },
    update: {},
    create: {
      fullName: "Sarah Jenkins",
      email: "organizer@techconf.org",
      phone: "+1-415-555-0122",
      passwordHash: organizerPasswordHash,
      role: UserRole.ORGANIZER,
      status: UserStatus.ACTIVE,
      bio: "Senior Event Producer specializing in Tech & Design Summits."
    }
  });

  const attendee = await prisma.user.upsert({
    where: { email: "john@example.com" },
    update: {},
    create: {
      fullName: "John Doe",
      email: "john@example.com",
      phone: "+1-212-555-0144",
      passwordHash: userPasswordHash,
      role: UserRole.CLIENT,
      status: UserStatus.ACTIVE,
      bio: "Tech enthusiast and product creator."
    }
  });

  console.log("✅ Users created: Admin, Organizer, Attendee");

  // 3. Categories
  const categoriesData = [
    {
      name: "Tech & AI",
      slug: "tech-ai",
      icon: "Cpu",
      description: "Artificial intelligence, software engineering, hardware, and developer conferences."
    },
    {
      name: "Music & Festivals",
      slug: "music-festivals",
      icon: "Music",
      description: "Live concerts, electronic festivals, acoustic sessions, and musical showcases."
    },
    {
      name: "Business & Networking",
      slug: "business-networking",
      icon: "Briefcase",
      description: "Founder meetups, venture funding forums, startup pitch nights, and leadership galas."
    },
    {
      name: "Design & Creative",
      slug: "design-creative",
      icon: "Palette",
      description: "UX/UI design, digital art, motion graphics, and film screenings."
    },
    {
      name: "Health & Fitness",
      slug: "health-fitness",
      icon: "HeartPulse",
      description: "Wellness retreats, yoga masterclasses, endurance sports, and holistic nutrition."
    },
    {
      name: "Food & Culinary",
      slug: "food-culinary",
      icon: "Utensils",
      description: "Gourmet tasting menus, sommelier masterclasses, street food galas, and chef showcases."
    }
  ];

  const categoriesMap = new Map<string, string>();
  for (const catData of categoriesData) {
    const cat = await prisma.category.upsert({
      where: { slug: catData.slug },
      update: catData,
      create: catData
    });
    categoriesMap.set(cat.slug, cat.id);
  }

  console.log("✅ Categories created");

  // 4. Events
  const eventsData = [
    {
      title: "Global AI & Tech Summit 2026",
      slug: "global-ai-tech-summit-2026",
      shortDescription: "Join 500+ tech leaders exploring LLMs, agentic AI, and scalable cloud architectures.",
      description:
        "The premier gathering for developers, AI researchers, and engineering executives. Featuring 3 days of keynotes, hands-on workshops, and exclusive networking sessions in Silicon Valley.",
      categoryId: categoriesMap.get("tech-ai")!,
      startDate: new Date("2026-10-15T09:00:00Z"),
      endDate: new Date("2026-10-17T18:00:00Z"),
      location: "San Francisco, CA",
      venueName: "Silicon Valley Convention Center",
      isVirtual: false,
      price: 149.0,
      capacity: 500,
      availableSpots: 342,
      status: EventStatus.PUBLISHED,
      thumbnailUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
      imageUrls: [
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
        "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=80"
      ],
      organizerId: organizer.id,
      tags: ["AI", "Machine Learning", "Cloud", "Developer"]
    },
    {
      title: "Neon Nights Electronic Music Festival",
      slug: "neon-nights-electronic-music-festival",
      shortDescription: "An immersive multi-stage audio-visual festival under the coastal skyline.",
      description:
        "Experience world-renowned electronic DJs, 3D laser visual shows, and high-energy music stages. Food trucks, VIP lounges, and art installations throughout the festival venue.",
      categoryId: categoriesMap.get("music-festivals")!,
      startDate: new Date("2026-11-05T18:00:00Z"),
      endDate: new Date("2026-11-06T04:00:00Z"),
      location: "Miami, FL",
      venueName: "Downtown Waterfront Park",
      isVirtual: false,
      price: 89.0,
      capacity: 1200,
      availableSpots: 850,
      status: EventStatus.PUBLISHED,
      thumbnailUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=80",
      imageUrls: [
        "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=80",
        "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=80"
      ],
      organizerId: organizer.id,
      tags: ["EDM", "Festival", "Live Music", "Nightlife"]
    },
    {
      title: "Venture Capital & Founder Forum",
      slug: "venture-capital-founder-forum",
      shortDescription: "Connect with angel investors, VC partners, and high-growth startup founders.",
      description:
        "An exclusive pitch & networking session connecting early-stage founders with top venture funds. Includes live pitch reviews, fireside chats, and structured speed-networking.",
      categoryId: categoriesMap.get("business-networking")!,
      startDate: new Date("2026-09-28T14:00:00Z"),
      endDate: new Date("2026-09-28T20:00:00Z"),
      location: "New York, NY",
      venueName: "Innovation Hub Manhattan",
      isVirtual: false,
      price: 0.0,
      capacity: 250,
      availableSpots: 48,
      status: EventStatus.PUBLISHED,
      thumbnailUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&q=80",
      imageUrls: ["https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&q=80"],
      organizerId: organizer.id,
      tags: ["Startups", "Venture Capital", "Networking", "Free"]
    },
    {
      title: "Modern UX/UI & Product Design Expo",
      slug: "modern-ux-ui-product-design-expo",
      shortDescription: "Explore design systems, micro-interactions, and AI-driven UI workflows.",
      description:
        "Elevate your design practice with masterclasses led by principal designers from top tech products. Learn design systems, Figma workflows, and motion design.",
      categoryId: categoriesMap.get("design-creative")!,
      startDate: new Date("2026-10-02T10:00:00Z"),
      endDate: new Date("2026-10-03T17:00:00Z"),
      location: "Austin, TX",
      venueName: "Austin Design Center",
      isVirtual: false,
      price: 45.0,
      capacity: 300,
      availableSpots: 120,
      status: EventStatus.PUBLISHED,
      thumbnailUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1200&q=80",
      imageUrls: ["https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1200&q=80"],
      organizerId: organizer.id,
      tags: ["UX", "UI", "Design Systems", "Figma"]
    },
    {
      title: "Mindfulness & Holistic Wellness Retreat",
      slug: "mindfulness-holistic-wellness-retreat",
      shortDescription: "A weekend of guided meditation, sound therapy, and mountain air.",
      description:
        "Recharge your mind and body with mountain yoga, sound bath relaxation, organic farm-to-table meals, and stress-reduction workshops.",
      categoryId: categoriesMap.get("health-fitness")!,
      startDate: new Date("2026-10-20T08:00:00Z"),
      endDate: new Date("2026-10-21T16:00:00Z"),
      location: "Denver, CO",
      venueName: "Echo Mountain Sanctuary",
      isVirtual: false,
      price: 75.0,
      capacity: 80,
      availableSpots: 15,
      status: EventStatus.PUBLISHED,
      thumbnailUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&q=80",
      imageUrls: ["https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&q=80"],
      organizerId: organizer.id,
      tags: ["Yoga", "Meditation", "Wellness", "Mindfulness"]
    },
    {
      title: "Artisanal Chef & Wine Tasting Gala",
      slug: "artisanal-chef-wine-tasting-gala",
      shortDescription: "A 5-course gourmet dining experience curated by Michelin-recognized chefs.",
      description:
        "Indulge in seasonal culinary pairings matched with boutique reserve wines. Live acoustic jazz accompaniment in an elegant glass atrium venue.",
      categoryId: categoriesMap.get("food-culinary")!,
      startDate: new Date("2026-11-12T19:00:00Z"),
      endDate: new Date("2026-11-12T23:00:00Z"),
      location: "Chicago, IL",
      venueName: "Grand Palais Atrium",
      isVirtual: false,
      price: 120.0,
      capacity: 100,
      availableSpots: 22,
      status: EventStatus.PUBLISHED,
      thumbnailUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80",
      imageUrls: ["https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80"],
      organizerId: organizer.id,
      tags: ["Gourmet", "Wine", "Fine Dining", "Chef Showcase"]
    },
    {
      title: "NextGen Web3 & Blockchain Masterclass",
      slug: "nextgen-web3-blockchain-masterclass",
      shortDescription: "Virtual interactive workshop on smart contract security and decentralized apps.",
      description:
        "Learn zero-knowledge proofs, smart contract auditing, and dApp architecture in this free interactive online broadcast featuring live coding labs.",
      categoryId: categoriesMap.get("tech-ai")!,
      startDate: new Date("2026-10-10T15:00:00Z"),
      endDate: new Date("2026-10-10T19:00:00Z"),
      location: "Online",
      venueName: "Virtual Mainstage",
      isVirtual: true,
      virtualLink: "https://live.eventflow.com/web3-masterclass",
      price: 0.0,
      capacity: 400,
      availableSpots: 210,
      status: EventStatus.PUBLISHED,
      thumbnailUrl: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&q=80",
      imageUrls: ["https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&q=80"],
      organizerId: organizer.id,
      tags: ["Web3", "Blockchain", "Smart Contracts", "Virtual"]
    }
  ];

  for (const evData of eventsData) {
    await prisma.event.upsert({
      where: { slug: evData.slug },
      update: evData,
      create: evData
    });
  }

  console.log("✅ Events created");

  // 5. Initial Reservation for Attendee
  const firstEvent = await prisma.event.findFirst({ where: { slug: "global-ai-tech-summit-2026" } });
  if (firstEvent) {
    await prisma.reservation.upsert({
      where: { reservationCode: "EVT-AI-2026-001" },
      update: {},
      create: {
        reservationCode: "EVT-AI-2026-001",
        userId: attendee.id,
        eventId: firstEvent.id,
        ticketCount: 1,
        totalAmount: firstEvent.price,
        status: ReservationStatus.CONFIRMED,
        paymentStatus: PaymentStatus.PAID
      }
    });

    await prisma.favorite.upsert({
      where: {
        userId_eventId: {
          userId: attendee.id,
          eventId: firstEvent.id
        }
      },
      update: {},
      create: {
        userId: attendee.id,
        eventId: firstEvent.id
      }
    });
  }

  console.log("✅ Sample Reservation & Favorite created");
  console.log("🎉 Database seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
