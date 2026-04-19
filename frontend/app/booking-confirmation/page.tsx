"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { BookingReceipt } from "@/components/booking-receipt"
import { PaymentForm } from "@/components/payment-form"
import { ArrowLeft } from "lucide-react"

interface BookingData {
  patientName: string
  patientEmail: string
  patientPhone: string
  appointmentDate: string
  appointmentTime: string
  doctorName: string
  consultationType: string
  baseAmount: number
  taxes: number
  totalAmount: number
  bookingId: string
  appointmentId: string
}

export default function BookingConfirmationPage() {
  const router = useRouter()
  const [bookingData, setBookingData] = useState<BookingData | null>(null)
  const [paymentComplete, setPaymentComplete] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get booking data from session storage or URL params
    const storedBooking = sessionStorage.getItem("bookingData")
    if (storedBooking) {
      setBookingData(JSON.parse(storedBooking))
      setLoading(false)
    } else {
      // If no booking data found, redirect back
      setTimeout(() => {
        router.push("/recommendations")
      }, 1000)
    }
  }, [router])

  const handlePaymentSuccess = () => {
    setPaymentComplete(true)
    // Store payment confirmation
    if (bookingData) {
      const paymentRecord = {
        ...bookingData,
        paymentStatus: "completed",
        paymentDate: new Date().toISOString(),
        transactionId: `TXN${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      }
      sessionStorage.setItem("paymentRecord", JSON.stringify(paymentRecord))
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="text-center">
            <div className="mx-auto mb-4 h-16 w-16 animate-spin rounded-full border-4 border-gray-300 border-t-[#0097a9] dark:border-slate-600 dark:border-t-teal-500"></div>
            <p className="font-medium text-gray-600 dark:text-slate-300">Loading booking details...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!bookingData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="text-center">
            <p className="font-medium text-gray-600 dark:text-slate-300">No booking data found. Redirecting...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-[#0097a9] hover:text-[#007a8a] mb-8 font-semibold hover:underline transition-colors"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        {/* Page Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            {paymentComplete ? "Payment Successful!" : "Complete Your Booking"}
          </h1>
          <p className="text-lg text-gray-600">
            {paymentComplete
              ? "Your appointment has been confirmed. Check your email for further details."
              : "Review your details and complete the payment to confirm your appointment."}
          </p>
        </div>

        {paymentComplete ? (
          // Success View
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Success Message */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8 text-center">
              <div className="text-6xl mb-4">✓</div>
              <h2 className="text-3xl font-bold text-green-900 mb-2">Payment Confirmed</h2>
              <p className="text-green-800 text-lg">
                Your appointment has been successfully booked and payment has been received.
              </p>
            </div>

            {/* Receipt Display */}
            <BookingReceipt bookingData={bookingData} />

            {/* Next Steps */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Next Steps</h3>
              <ol className="space-y-4">
                <li className="flex gap-4">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#0097a9] text-white font-bold flex-shrink-0">
                    1
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">Confirmation Email</p>
                    <p className="text-gray-600">
                      A detailed confirmation email has been sent to {bookingData.patientEmail}
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#0097a9] text-white font-bold flex-shrink-0">
                    2
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">Appointment Reminder</p>
                    <p className="text-gray-600">You will receive a reminder 24 hours before your appointment</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#0097a9] text-white font-bold flex-shrink-0">
                    3
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">Join the Consultation</p>
                    <p className="text-gray-600">
                      Join your video consultation at the scheduled time using the link sent in your confirmation email
                    </p>
                  </div>
                </li>
              </ol>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push("/")}
                className="px-8 py-3 bg-gradient-to-r from-[#0097a9] to-[#007a8a] text-white font-semibold rounded-lg hover:shadow-lg transition-all"
              >
                Go to Home
              </button>
              <button
                onClick={() => router.push("/recommendations")}
                className="px-8 py-3 border-2 border-[#0097a9] text-[#0097a9] font-semibold rounded-lg hover:bg-[#0097a9]/10 transition-all"
              >
                View Doctor Directory
              </button>
            </div>
          </div>
        ) : (
          // Booking & Payment View
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Left: Receipt */}
            <div>
              <BookingReceipt bookingData={bookingData} />
            </div>

            {/* Right: Payment Form */}
            <div>
              <PaymentForm
                amount={bookingData.totalAmount}
                bookingId={bookingData.bookingId}
                onPaymentSuccess={handlePaymentSuccess}
              />

              {/* Payment Methods Info */}
              <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg">
                <p className="text-sm text-blue-900">
                  <span className="font-semibold">Demo Mode:</span> This is a demonstration. Use any card details
                  (16 digits for card number, MM/YY for expiry, 3 digits for CVV) to test the payment flow.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
