export type EventCategory = {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description?: string;
  _count?: { events: number };
};

export type EventItem = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  categoryId: string;
  category?: EventCategory;
  startDate: string | Date;
  endDate: string | Date;
  location: string;
  venueName: string;
  isVirtual: boolean;
  virtualLink?: string | null;
  price: number;
  capacity: number;
  availableSpots: number;
  status: "DRAFT" | "PUBLISHED" | "CANCELLED" | "COMPLETED";
  thumbnailUrl: string;
  imageUrls: string[];
  organizerId: string;
  organizer?: {
    id: string;
    fullName: string;
    email: string;
    avatarUrl?: string | null;
    bio?: string | null;
  };
  tags: string[];
  createdAt?: string | Date;
  updatedAt?: string | Date;
};

export type EventReservation = {
  id: string;
  reservationCode: string;
  userId: string;
  eventId: string;
  ticketCount: number;
  totalAmount: number;
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "CHECKED_IN";
  paymentStatus: "PENDING" | "FREE" | "PAID" | "REFUNDED";
  createdAt: string | Date;
  event?: EventItem;
  user?: {
    id: string;
    fullName: string;
    email: string;
    phone: string;
  };
};

export const eventCategories: EventCategory[] = [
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

export const mockEvents: EventItem[] = [
  {
    id: "evt-1",
    title: "Global AI & Tech Summit 2026",
    slug: "global-ai-tech-summit-2026",
    shortDescription: "Join 500+ tech leaders exploring LLMs, agentic AI, and scalable cloud architectures.",
    description:
      "The premier gathering for developers, AI researchers, and engineering executives. Featuring 3 days of keynotes, hands-on workshops, and exclusive networking sessions in Silicon Valley.",
    categoryId: "cat-1",
    category: eventCategories[0],
    startDate: "2026-10-15T09:00:00Z",
    endDate: "2026-10-17T18:00:00Z",
    location: "San Francisco, CA",
    venueName: "Silicon Valley Convention Center",
    isVirtual: false,
    price: 149.0,
    capacity: 500,
    availableSpots: 342,
    status: "PUBLISHED",
    thumbnailUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
    imageUrls: [
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=80"
    ],
    organizerId: "org-1",
    organizer: {
      id: "org-1",
      fullName: "Sarah Jenkins",
      email: "organizer@techconf.org",
      bio: "Senior Event Producer specializing in Tech & Design Summits."
    },
    tags: ["AI", "Machine Learning", "Cloud", "Developer"]
  },
  {
    id: "evt-2",
    title: "Neon Nights Electronic Music Festival",
    slug: "neon-nights-electronic-music-festival",
    shortDescription: "An immersive multi-stage audio-visual festival under the coastal skyline.",
    description:
      "Experience world-renowned electronic DJs, 3D laser visual shows, and high-energy music stages. Food trucks, VIP lounges, and art installations throughout the festival venue.",
    categoryId: "cat-2",
    category: eventCategories[1],
    startDate: "2026-11-05T18:00:00Z",
    endDate: "2026-11-06T04:00:00Z",
    location: "Miami, FL",
    venueName: "Downtown Waterfront Park",
    isVirtual: false,
    price: 89.0,
    capacity: 1200,
    availableSpots: 850,
    status: "PUBLISHED",
    thumbnailUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=80",
    imageUrls: ["https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=80"],
    organizerId: "org-1",
    organizer: {
      id: "org-1",
      fullName: "Sarah Jenkins",
      email: "organizer@techconf.org",
      bio: "Senior Event Producer"
    },
    tags: ["EDM", "Festival", "Live Music", "Nightlife"]
  },
  {
    id: "evt-3",
    title: "Venture Capital & Founder Forum",
    slug: "venture-capital-founder-forum",
    shortDescription: "Connect with angel investors, VC partners, and high-growth startup founders.",
    description:
      "An exclusive pitch & networking session connecting early-stage founders with top venture funds. Includes live pitch reviews, fireside chats, and structured speed-networking.",
    categoryId: "cat-3",
    category: eventCategories[2],
    startDate: "2026-09-28T14:00:00Z",
    endDate: "2026-09-28T20:00:00Z",
    location: "New York, NY",
    venueName: "Innovation Hub Manhattan",
    isVirtual: false,
    price: 0.0,
    capacity: 250,
    availableSpots: 48,
    status: "PUBLISHED",
    thumbnailUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&q=80",
    imageUrls: ["https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&q=80"],
    organizerId: "org-1",
    organizer: {
      id: "org-1",
      fullName: "Sarah Jenkins",
      email: "organizer@techconf.org"
    },
    tags: ["Startups", "Venture Capital", "Networking", "Free"]
  },
  {
    id: "evt-4",
    title: "Modern UX/UI & Product Design Expo",
    slug: "modern-ux-ui-product-design-expo",
    shortDescription: "Explore design systems, micro-interactions, and AI-driven UI workflows.",
    description:
      "Elevate your design practice with masterclasses led by principal designers from top tech products. Learn design systems, Figma workflows, and motion design.",
    categoryId: "cat-4",
    category: eventCategories[3],
    startDate: "2026-10-02T10:00:00Z",
    endDate: "2026-10-03T17:00:00Z",
    location: "Austin, TX",
    venueName: "Austin Design Center",
    isVirtual: false,
    price: 45.0,
    capacity: 300,
    availableSpots: 120,
    status: "PUBLISHED",
    thumbnailUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1200&q=80",
    imageUrls: ["https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1200&q=80"],
    organizerId: "org-1",
    organizer: {
      id: "org-1",
      fullName: "Sarah Jenkins",
      email: "organizer@techconf.org"
    },
    tags: ["UX", "UI", "Design Systems", "Figma"]
  }
];

export const reservationSteps = [
  {
    step: "01",
    title: "Discover & Filter Events",
    description: "Browse by category, location, date, or price (Free vs Paid) with real-time availability counters."
  },
  {
    step: "02",
    title: "Instant Ticket Reservation",
    description: "Select ticket count, confirm attendee details, and secure your place before spots fill up."
  },
  {
    step: "03",
    title: "Manage & Attend",
    description: "Receive instant confirmation codes, access your tickets under your dashboard, or cancel anytime."
  }
];

export const adminStats = [
  { label: "Total Events", value: "24", trend: "+4 this month" },
  { label: "Upcoming Events", value: "18", trend: "High attendee demand" },
  { label: "Active Registrations", value: "1,420", trend: "+24% vs last month" },
  { label: "Ticket Sales", value: "$48.5K", trend: "Revenue momentum" }
];
