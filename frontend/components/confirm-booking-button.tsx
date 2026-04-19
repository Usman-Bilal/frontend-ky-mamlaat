"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CheckCircle, Loader2 } from "lucide-react"

interface ConfirmBookingButtonProps {
  doctorUserId: string
  doctorName: string
  consultationType: string
  appointmentDate?: string
  appointmentTime?: string
  patientName?: string
  patientEmail?: string
  patientPhone?: string
  baseAmount?: number
  className?: string
}

export function ConfirmBookingButton({
  doctorUserId,
  doctorName,
  consultationType,
  appointmentDate = new Date().toISOString().split("T")[0],
  appointmentTime = "10:00 AM",
  patientName = "Patient Name",
  patientEmail = "patient@example.com",
  patientPhone = "+92 300 1234567",
  baseAmount = 5000,
  className = "",
}: ConfirmBookingButtonProps) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  const handleConfirmBooking = async () => {
    setErr(null)
    setBusy(true)
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctorId: doctorUserId,
          appointmentDate,
          appointmentTime,
          consultationType,
          baseAmount,
          patientName,
          patientEmail,
          patientPhone,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setErr(typeof data.error === "string" ? data.error : "Booking failed")
        return
      }
      if (data.booking) {
        sessionStorage.setItem("bookingData", JSON.stringify(data.booking))
        router.push("/booking-confirmation")
      } else {
        setErr("Unexpected response")
      }
    } catch {
      setErr("Network error")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-1 flex-col gap-2">
      {err && <p className="text-center text-xs text-red-600">{err}</p>}
      <button
        type="button"
        disabled={busy}
        onClick={() => void handleConfirmBooking()}
        className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#0097a9] to-[#007a8a] px-6 py-3 font-semibold text-white transition-all hover:shadow-lg active:scale-95 disabled:opacity-60 ${className}`}
      >
        {busy ? <Loader2 size={20} className="animate-spin" /> : <CheckCircle size={20} />}
        {busy ? "Saving…" : "Confirm Booking"}
      </button>
    </div>
  )
}
