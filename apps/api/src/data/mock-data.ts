export const cars = [
  {
    id: "c1",
    brand: "Range Rover",
    model: "Sport Autobiography",
    year: 2025,
    category: "Luxury SUV",
    pricePerDay: 390,
    transmission: "Automatic",
    fuelType: "Hybrid",
    seats: 5,
    status: "available"
  },
  {
    id: "c2",
    brand: "Porsche",
    model: "911 Carrera S",
    year: 2024,
    category: "Performance",
    pricePerDay: 520,
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 4,
    status: "reserved"
  }
];

export const users = [
  {
    id: "u1",
    fullName: "Admin User",
    email: "admin@premier-rentals.com",
    phone: "+212600000000",
    role: "admin",
    status: "active"
  },
  {
    id: "u2",
    fullName: "Yassine El Idrissi",
    email: "yassine@client.com",
    phone: "+212611111111",
    role: "client",
    status: "active"
  }
];

export const reservations = [
  {
    id: "RES-2026-0412",
    userId: "u2",
    carId: "c1",
    status: "confirmed",
    paymentStatus: "deposit_paid",
    pickupDate: "2026-05-24",
    returnDate: "2026-05-28",
    pickupLocation: "Casablanca Airport",
    returnLocation: "Casablanca Airport",
    totalPrice: 1560
  }
];

export const expenses = [
  { id: "e1", category: "Maintenance", amount: 600, date: "2026-05-10" },
  { id: "e2", category: "Insurance", amount: 1800, date: "2026-05-03" }
];
