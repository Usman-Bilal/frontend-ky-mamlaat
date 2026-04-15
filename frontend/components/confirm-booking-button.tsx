"use client"

import { useRouter } from "next/navigation"
import { CheckCircle } from "lucide-react"

interface ConfirmBookingButtonProps {
  doctorName: string
  doctorId: string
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
  doctorName,
  doctorId,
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

  const handleConfirmBooking = () => {
    const taxes = baseAmount * 0.1
    const totalAmount = baseAmount + taxes

    const bookingData = {
      patientName,
      patientEmail,
      patientPhone,
      appointmentDate,
      appointmentTime,
      doctorName,
      consultationType,
      baseAmount,
      taxes,
      totalAmount,
      bookingId: `BK${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      appointmentId: `AP${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
    }

    // Store booking data in session
    sessionStorage.setItem("bookingData", JSON.stringify(bookingData))

    // Redirect to booking confirmation page
    router.push("/booking-confirmation")
  }

  return (
    <button
      onClick={handleConfirmBooking}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#0097a9] to-[#007a8a] text-white font-semibold rounded-lg hover:shadow-lg transition-all active:scale-95 ${className}`}
    >
      <CheckCircle size={20} />
      Confirm Booking
    </button>
  )
}
