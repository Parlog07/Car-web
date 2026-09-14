"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function UserCancelTicketButton({ reservationId }: { reservationId: string }) {
  const router = useRouter();
  const [isCancelling, setIsCancelling] = useState(false);

  const handleCancel = async () => {
    if (!confirm("Are you sure you want to cancel this ticket reservation?")) {
      return;
    }
    setIsCancelling(true);
    try {
      const res = await fetch(`/api/reservations/${reservationId}`, {
        method: "DELETE"
      });
      if (res.ok) {
        router.refresh();
      } else {
        alert("Failed to cancel ticket reservation.");
      }
    } catch {
      alert("Error cancelling ticket reservation.");
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <button
      onClick={handleCancel}
      disabled={isCancelling}
      className="rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/20 disabled:opacity-50"
    >
      {isCancelling ? "Cancelling..." : "Cancel Ticket"}
    </button>
  );
}
