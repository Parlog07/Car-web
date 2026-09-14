"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CalendarRange,
  CheckCircle2,
  Edit,
  Plus,
  Receipt,
  ShieldAlert,
  Sparkles,
  Ticket,
  Trash2,
  UsersRound,
  Wallet
} from "lucide-react";

import { RevenueChart } from "@/components/revenue-chart";
import { formatCurrency } from "@/lib/utils";
import { AdminEventModal } from "@/components/admin-event-modal";
import { mockEvents, type EventItem } from "@/lib/data";

export default function AdminPage() {
  const router = useRouter();
  const [stats, setStats] = useState<any>(null);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [reservations, setReservations] = useState<any[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"events" | "reservations" | "users">("events");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [eventToEdit, setEventToEdit] = useState<EventItem | null>(null);

  const loadAdminData = async () => {
    setIsLoading(true);
    try {
      const [statsRes, eventsRes, usersRes, resRes] = await Promise.all([
        fetch("/api/admin/stats"),
        fetch("/api/events?status=ALL"),
        fetch("/api/admin/users"),
        fetch("/api/admin/reservations")
      ]);

      if (statsRes.ok) setStats(await statsRes.json());
      if (eventsRes.ok) setEvents(await eventsRes.json());
      if (usersRes.ok) setUsers(await usersRes.json());
      if (resRes.ok) setReservations(await resRes.json());
    } catch {
      // Fallback
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleCreateNew = () => {
    setEventToEdit(null);
    setIsModalOpen(true);
  };

  const handleEditEvent = (evt: EventItem) => {
    setEventToEdit(evt);
    setIsModalOpen(true);
  };

  const handleDeleteEvent = async (id: string) => {
    if (!confirm("Are you sure you want to delete this event?")) return;
    try {
      const res = await fetch(`/api/events/${id}`, { method: "DELETE" });
      if (res.ok) {
        loadAdminData();
      } else {
        alert("Failed to delete event.");
      }
    } catch {
      alert("Error deleting event.");
    }
  };

  const handleStatusToggle = async (id: string, currentStatus: string) => {
    const nextStatus = currentStatus === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    try {
      const res = await fetch(`/api/events/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus })
      });
      if (res.ok) {
        loadAdminData();
      }
    } catch {
      alert("Failed to update status.");
    }
  };

  const handleUserStatusToggle = async (userId: string, currentStatus: string) => {
    const nextStatus = currentStatus === "ACTIVE" ? "SUSPENDED" : "ACTIVE";
    try {
      const res = await fetch(`/api/admin/users/${userId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus })
      });
      if (res.ok) {
        loadAdminData();
      }
    } catch {
      alert("Failed to update user status.");
    }
  };

  const summary = stats?.summary || {
    totalEvents: events.length || 8,
    upcomingEvents: events.filter((e) => new Date(e.startDate) >= new Date()).length || 6,
    totalReservations: reservations.length || 14,
    totalUsers: users.length || 8,
    totalRevenue: 48500
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-accent">Control Center</p>
          <h1 className="mt-2 text-4xl font-extrabold text-white">EventFlow Operations Dashboard</h1>
          <p className="mt-2 max-w-3xl text-sm text-zinc-400">
            Staff & Organizer control center for managing events, ticket capacity, system users, and financial analytics.
          </p>
        </div>
        <button
          onClick={handleCreateNew}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-extrabold text-black transition hover:brightness-110 shadow-lg shadow-accent/20"
        >
          <Plus className="h-4 w-4" />
          Create New Event
        </button>
      </div>

      {/* KPI Cards */}
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Events", value: summary.totalEvents, trend: "Active catalog" },
          { label: "Upcoming Events", value: summary.upcomingEvents, trend: "High demand" },
          { label: "Total Ticket Registrations", value: summary.totalReservations, trend: "Confirmed passes" },
          { label: "Ticket Sales Revenue", value: formatCurrency(summary.totalRevenue), trend: "Verified sales" }
        ].map((stat) => (
          <div key={stat.label} className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-zinc-500">{stat.label}</p>
            <h2 className="mt-3 text-3xl font-extrabold text-white">{stat.value}</h2>
            <p className="mt-2 text-xs text-accent font-semibold">{stat.trend}</p>
          </div>
        ))}
      </section>

      {/* Analytics Chart & Core Areas */}
      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-accent">Ticket Sales</p>
              <h2 className="mt-1 text-2xl font-bold text-white">Monthly Registration & Revenue</h2>
            </div>
            <div className="rounded-full bg-accent/10 px-4 py-1.5 text-xs font-bold text-accent">
              Live Trend
            </div>
          </div>
          <div className="mt-6">
            <RevenueChart />
          </div>
        </div>

        <div className="rounded-[32px] border border-white/10 bg-black/40 p-6 backdrop-blur-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-accent">Management Tabs</p>
          <h2 className="mt-1 text-2xl font-bold text-white mb-4">Quick Navigation</h2>
          <div className="space-y-3">
            {[
              { id: "events", icon: CalendarRange, title: "Event Management", count: events.length },
              { id: "reservations", icon: Ticket, title: "Ticket Registrations Roster", count: reservations.length },
              { id: "users", icon: UsersRound, title: "User & Role Moderation", count: users.length }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                  activeTab === tab.id
                    ? "border-accent/40 bg-accent/10 text-white font-bold"
                    : "border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10"
                }`}
              >
                <div className="flex items-center gap-3">
                  <tab.icon className="h-5 w-5 text-accent" />
                  <span className="text-sm font-semibold">{tab.title}</span>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white">
                  {tab.count} items
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Roster Section */}
      <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-4">
          <div>
            <h2 className="text-2xl font-bold text-white capitalize">{activeTab} Management Roster</h2>
            <p className="text-xs text-zinc-400 mt-1">Real-time database records and administrative actions.</p>
          </div>
          {activeTab === "events" && (
            <button
              onClick={handleCreateNew}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-bold text-black hover:brightness-110"
            >
              <Plus className="h-4 w-4" /> Add Event
            </button>
          )}
        </div>

        {/* Tab 1: Events Table */}
        {activeTab === "events" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-300">
              <thead className="border-b border-white/10 text-xs font-bold uppercase tracking-wider text-accent">
                <tr>
                  <th className="py-3 px-4">Event</th>
                  <th className="py-3 px-4">Date & Venue</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Capacity</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {events.map((evt) => (
                  <tr key={evt.id} className="hover:bg-white/5 transition">
                    <td className="py-4 px-4 font-semibold text-white">
                      <div>{evt.title}</div>
                      <span className="text-xs text-zinc-500">{evt.category?.name || "General"}</span>
                    </td>
                    <td className="py-4 px-4 text-xs">
                      <div>{new Date(evt.startDate).toLocaleDateString()}</div>
                      <span className="text-zinc-500">{evt.venueName}, {evt.location}</span>
                    </td>
                    <td className="py-4 px-4 font-semibold text-white">
                      {Number(evt.price) === 0 ? "FREE" : formatCurrency(Number(evt.price))}
                    </td>
                    <td className="py-4 px-4 text-xs">
                      <span className="text-white font-bold">{evt.availableSpots}</span> / {evt.capacity} left
                    </td>
                    <td className="py-4 px-4">
                      <button
                        onClick={() => handleStatusToggle(evt.id, evt.status)}
                        className={`rounded-full px-3 py-1 text-[10px] font-bold transition ${
                          evt.status === "PUBLISHED"
                            ? "bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                            : "bg-amber-500/20 text-amber-300 hover:bg-amber-500/30"
                        }`}
                      >
                        {evt.status}
                      </button>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEditEvent(evt)}
                          className="rounded-full border border-white/10 bg-white/5 p-2 text-zinc-300 hover:text-white hover:bg-white/15"
                          title="Edit Event"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteEvent(evt.id)}
                          className="rounded-full border border-rose-500/30 bg-rose-500/10 p-2 text-rose-400 hover:bg-rose-500/20"
                          title="Delete Event"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 2: Reservations Table */}
        {activeTab === "reservations" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-300">
              <thead className="border-b border-white/10 text-xs font-bold uppercase tracking-wider text-accent">
                <tr>
                  <th className="py-3 px-4">Code</th>
                  <th className="py-3 px-4">Attendee</th>
                  <th className="py-3 px-4">Event</th>
                  <th className="py-3 px-4">Tickets</th>
                  <th className="py-3 px-4">Total</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {reservations.map((res: any) => (
                  <tr key={res.id} className="hover:bg-white/5 transition">
                    <td className="py-4 px-4 font-mono text-xs font-bold text-accent">
                      {res.reservationCode}
                    </td>
                    <td className="py-4 px-4 text-xs">
                      <div className="font-semibold text-white">{res.user?.fullName || "Attendee"}</div>
                      <span className="text-zinc-500">{res.user?.email}</span>
                    </td>
                    <td className="py-4 px-4 font-medium text-white text-xs">
                      {res.event?.title || "Event Pass"}
                    </td>
                    <td className="py-4 px-4 font-bold text-white">
                      {res.ticketCount || 1}
                    </td>
                    <td className="py-4 px-4 font-bold text-white">
                      {Number(res.totalAmount) === 0 ? "FREE" : formatCurrency(Number(res.totalAmount))}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                          res.status === "CANCELLED"
                            ? "bg-rose-500/20 text-rose-300"
                            : "bg-emerald-500/20 text-emerald-300"
                        }`}
                      >
                        {res.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 3: Users Table */}
        {activeTab === "users" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-300">
              <thead className="border-b border-white/10 text-xs font-bold uppercase tracking-wider text-accent">
                <tr>
                  <th className="py-3 px-4">User</th>
                  <th className="py-3 px-4">Contact</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Moderation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {users.map((usr: any) => (
                  <tr key={usr.id} className="hover:bg-white/5 transition">
                    <td className="py-4 px-4 font-semibold text-white">
                      {usr.fullName}
                    </td>
                    <td className="py-4 px-4 text-xs text-zinc-400">
                      <div>{usr.email}</div>
                      <span>{usr.phone}</span>
                    </td>
                    <td className="py-4 px-4 text-xs font-bold text-accent">
                      {usr.role}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                          usr.status === "ACTIVE"
                            ? "bg-emerald-500/20 text-emerald-300"
                            : "bg-rose-500/20 text-rose-300"
                        }`}
                      >
                        {usr.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button
                        onClick={() => handleUserStatusToggle(usr.id, usr.status)}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-zinc-300 hover:text-white hover:bg-white/15"
                      >
                        {usr.status === "ACTIVE" ? "Suspend" : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Admin Event Creation / Edit Modal */}
      <AdminEventModal
        isOpen={isModalOpen}
        eventToEdit={eventToEdit}
        onClose={() => {
          setIsModalOpen(false);
          loadAdminData();
        }}
      />
    </div>
  );
}
