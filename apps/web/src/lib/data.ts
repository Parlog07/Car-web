export type Car = {
  id: string;
  slug: string;
  brand: string;
  model: string;
  year: number;
  category: string;
  pricePerDay: number;
  fuel: string;
  transmission: string;
  seats: number;
  color: string;
  mileage: string;
  availability: "Available" | "Reserved" | "Maintenance";
  heroImage: string;
  gallery: string[];
  features: string[];
  included: string[];
  insurance: string;
  deposit: number;
  popularity: number;
};

export const cars: Car[] = [
  {
    id: "c1",
    slug: "range-rover-sport-2025",
    brand: "Range Rover",
    model: "Sport Autobiography",
    year: 2025,
    category: "Luxury SUV",
    pricePerDay: 390,
    fuel: "Hybrid",
    transmission: "Automatic",
    seats: 5,
    color: "Obsidian Black",
    mileage: "12,400 km",
    availability: "Available",
    heroImage:
      "https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80"
    ],
    features: ["Adaptive suspension", "Panoramic roof", "Meridian 3D audio", "Driver assistance suite"],
    included: ["Full insurance support", "Airport pickup", "24/7 concierge", "Unlimited support"],
    insurance: "Comprehensive premium coverage",
    deposit: 2500,
    popularity: 96
  },
  {
    id: "c2",
    slug: "porsche-911-carrera-s",
    brand: "Porsche",
    model: "911 Carrera S",
    year: 2024,
    category: "Performance",
    pricePerDay: 520,
    fuel: "Petrol",
    transmission: "Automatic",
    seats: 4,
    color: "Arctic Silver",
    mileage: "8,200 km",
    availability: "Reserved",
    heroImage:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80"
    ],
    features: ["Sport Chrono package", "Launch control", "Carbon trim", "BOSE surround system"],
    included: ["Priority delivery", "Damage support", "Road assistance", "VIP check-in"],
    insurance: "Sport-class coverage",
    deposit: 3500,
    popularity: 99
  },
  {
    id: "c3",
    slug: "mercedes-s580-maybach",
    brand: "Mercedes",
    model: "S580 Maybach",
    year: 2025,
    category: "Executive",
    pricePerDay: 610,
    fuel: "Hybrid",
    transmission: "Automatic",
    seats: 4,
    color: "Midnight Emerald",
    mileage: "5,100 km",
    availability: "Available",
    heroImage:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1541348263662-e068662d82af?auto=format&fit=crop&w=1200&q=80"
    ],
    features: ["Rear executive suite", "Burmester high-end 4D", "Ambient fragrance", "Massage seating"],
    included: ["Chauffeur option", "Meet and greet", "Priority support", "Daily detailing"],
    insurance: "Executive premium coverage",
    deposit: 4000,
    popularity: 94
  },
  {
    id: "c4",
    slug: "bmw-x7-shadow-line",
    brand: "BMW",
    model: "X7 Shadow Line",
    year: 2024,
    category: "Family Luxury",
    pricePerDay: 340,
    fuel: "Diesel",
    transmission: "Automatic",
    seats: 7,
    color: "Frozen Graphite",
    mileage: "14,200 km",
    availability: "Maintenance",
    heroImage:
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1200&q=80"
    ],
    features: ["Seven-seat comfort", "Sky lounge roof", "Adaptive cruise", "Harman Kardon audio"],
    included: ["Free child seat", "Family transfer", "Road support", "Flexible returns"],
    insurance: "Premium family coverage",
    deposit: 2200,
    popularity: 88
  }
];

export const cities = ["Casablanca", "Marrakech", "Rabat", "Tangier", "Agadir"];

export const reservationSteps = [
  {
    step: "01",
    title: "Choose dates & location",
    description: "Select your city, schedule, delivery preference, and car category in seconds."
  },
  {
    step: "02",
    title: "Secure your account",
    description: "Quick sign-up with strong authentication, verified identity, and saved preferences."
  },
  {
    step: "03",
    title: "Confirm instantly",
    description: "Review pricing, insurance, deposit, and get a contract-ready reservation immediately."
  }
];

export const dashboardReservations = [
  {
    id: "RES-2026-0412",
    car: "Range Rover Sport Autobiography",
    dates: "24 May - 28 May",
    location: "Casablanca Airport",
    status: "Active",
    paymentStatus: "Deposit paid"
  },
  {
    id: "RES-2026-0308",
    car: "Mercedes S580 Maybach",
    dates: "05 Jun - 09 Jun",
    location: "Marrakech Center",
    status: "Upcoming",
    paymentStatus: "Pending final payment"
  },
  {
    id: "RES-2026-0186",
    car: "BMW X7 Shadow Line",
    dates: "11 Apr - 14 Apr",
    location: "Rabat Downtown",
    status: "Completed",
    paymentStatus: "Paid"
  }
];

export const revenueTrend = [
  { month: "Jan", revenue: 18000, bookings: 42 },
  { month: "Feb", revenue: 24000, bookings: 58 },
  { month: "Mar", revenue: 28000, bookings: 63 },
  { month: "Apr", revenue: 34000, bookings: 79 },
  { month: "May", revenue: 39000, bookings: 92 },
  { month: "Jun", revenue: 42000, bookings: 98 }
];

export const adminStats = [
  { label: "Fleet size", value: "84", trend: "+12% this quarter" },
  { label: "Available now", value: "61", trend: "High weekend inventory" },
  { label: "Reserved", value: "19", trend: "7 ending within 48h" },
  { label: "Monthly revenue", value: "€42K", trend: "+18% vs last month" }
];

export const reservationBoard = [
  { car: "Range Rover Sport", status: "Reserved", window: "21 May - 25 May" },
  { car: "Porsche 911 Carrera S", status: "Ending soon", window: "20 May - 22 May" },
  { car: "Mercedes S580 Maybach", status: "Available", window: "Open this week" },
  { car: "BMW X7 Shadow Line", status: "Maintenance", window: "Service until 24 May" }
];
