import { PaymentStatus, ReservationStatus, Prisma, type Reservation } from "@prisma/client";
import { getEventByIdOrSlug, updateEventCapacityAndSpots } from "./event-store.js";
import { prisma } from "./prisma.js";

export type ReservationWithDetails = Reservation & {
  event?: {
    id: string;
    title: string;
    slug: string;
    startDate: Date;
    endDate: Date;
    location: string;
    venueName: string;
    thumbnailUrl: string;
    price: Prisma.Decimal;
    category?: { name: string; icon: string };
  };
  user?: {
    id: string;
    fullName: string;
    email: string;
    phone: string;
  };
};

const globalForReservationStore = globalThis as unknown as {
  memoryReservations?: Map<string, ReservationWithDetails>;
};

const hasDatabaseUrl = Boolean(process.env.DATABASE_URL);
const memoryReservations = globalForReservationStore.memoryReservations ?? new Map<string, ReservationWithDetails>();

if (!globalForReservationStore.memoryReservations) {
  globalForReservationStore.memoryReservations = memoryReservations;
}

export async function createReservation(input: { userId: string; eventId: string; ticketCount?: number }) {
  const ticketCount = input.ticketCount ?? 1;
  const event = await getEventByIdOrSlug(input.eventId);

  if (!event) {
    throw new Error("EVENT_NOT_FOUND");
  }

  if (event.availableSpots < ticketCount) {
    throw new Error("CAPACITY_FULL");
  }

  const unitPrice = Number(event.price);
  const totalAmount = unitPrice * ticketCount;
  const paymentStatus = unitPrice === 0 ? PaymentStatus.FREE : PaymentStatus.PAID;
  const reservationCode = `EVT-${event.title.slice(0, 3).toUpperCase()}-${Date.now().toString().slice(-6)}`;

  if (!hasDatabaseUrl) {
    // Check duplicate reservation in memory
    for (const res of memoryReservations.values()) {
      if (res.userId === input.userId && res.eventId === event.id && res.status !== ReservationStatus.CANCELLED) {
        throw new Error("DUPLICATE_RESERVATION");
      }
    }

    const id = `res-${Date.now()}`;
    const newReservation: ReservationWithDetails = {
      id,
      reservationCode,
      userId: input.userId,
      eventId: event.id,
      ticketCount,
      totalAmount: new Prisma.Decimal(totalAmount),
      status: ReservationStatus.CONFIRMED,
      paymentStatus,
      createdAt: new Date(),
      updatedAt: new Date(),
      event: {
        id: event.id,
        title: event.title,
        slug: event.slug,
        startDate: event.startDate,
        endDate: event.endDate,
        location: event.location,
        venueName: event.venueName,
        thumbnailUrl: event.thumbnailUrl,
        price: event.price,
        category: event.category ? { name: event.category.name, icon: event.category.icon } : undefined
      }
    };

    memoryReservations.set(id, newReservation);
    await updateEventCapacityAndSpots(event.id, -ticketCount);
    return newReservation;
  }

  // Database transaction for capacity safety & duplicate check
  const existing = await prisma.reservation.findFirst({
    where: {
      userId: input.userId,
      eventId: event.id,
      status: { not: ReservationStatus.CANCELLED }
    }
  });

  if (existing) {
    throw new Error("DUPLICATE_RESERVATION");
  }

  const reservation = await prisma.$transaction(async (tx) => {
    // Re-check capacity inside transaction
    const currentEvt = await tx.event.findUnique({ where: { id: event.id } });
    if (!currentEvt || currentEvt.availableSpots < ticketCount) {
      throw new Error("CAPACITY_FULL");
    }

    await tx.event.update({
      where: { id: event.id },
      data: { availableSpots: currentEvt.availableSpots - ticketCount }
    });

    const created = await tx.reservation.create({
      data: {
        reservationCode,
        userId: input.userId,
        eventId: event.id,
        ticketCount,
        totalAmount,
        status: ReservationStatus.CONFIRMED,
        paymentStatus
      },
      include: {
        event: {
          include: {
            category: { select: { name: true, icon: true } }
          }
        },
        user: {
          select: { id: true, fullName: true, email: true, phone: true }
        }
      }
    });

    return created;
  });

  return reservation;
}

export async function getUserReservations(userId: string) {
  if (!hasDatabaseUrl) {
    const list = Array.from(memoryReservations.values()).filter((r) => r.userId === userId);
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  return prisma.reservation.findMany({
    where: { userId },
    include: {
      event: {
        include: {
          category: { select: { name: true, icon: true } }
        }
      }
    },
    orderBy: { createdAt: "desc" }
  });
}

export async function listAllReservations() {
  if (!hasDatabaseUrl) {
    return Array.from(memoryReservations.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  return prisma.reservation.findMany({
    include: {
      event: {
        select: { id: true, title: true, slug: true, startDate: true, location: true, price: true, thumbnailUrl: true }
      },
      user: {
        select: { id: true, fullName: true, email: true, phone: true }
      }
    },
    orderBy: { createdAt: "desc" }
  });
}

export async function cancelReservation(reservationId: string, userId?: string) {
  if (!hasDatabaseUrl) {
    const res = memoryReservations.get(reservationId);
    if (!res) throw new Error("RESERVATION_NOT_FOUND");
    if (userId && res.userId !== userId) throw new Error("UNAUTHORIZED");

    if (res.status === ReservationStatus.CANCELLED) {
      return res;
    }

    res.status = ReservationStatus.CANCELLED;
    res.updatedAt = new Date();
    memoryReservations.set(reservationId, res);

    await updateEventCapacityAndSpots(res.eventId, res.ticketCount);
    return res;
  }

  const res = await prisma.reservation.findUnique({
    where: { id: reservationId }
  });

  if (!res) throw new Error("RESERVATION_NOT_FOUND");
  if (userId && res.userId !== userId) throw new Error("UNAUTHORIZED");

  if (res.status === ReservationStatus.CANCELLED) {
    return res;
  }

  const cancelled = await prisma.$transaction(async (tx) => {
    const updated = await tx.reservation.update({
      where: { id: reservationId },
      data: { status: ReservationStatus.CANCELLED }
    });

    await tx.event.update({
      where: { id: res.eventId },
      data: { availableSpots: { increment: res.ticketCount } }
    });

    return updated;
  });

  return cancelled;
}
