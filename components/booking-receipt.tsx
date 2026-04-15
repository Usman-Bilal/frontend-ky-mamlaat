"use client"

import { Download, Copy, Check } from "lucide-react"
import { useState } from "react"

interface BookingReceiptProps {
  bookingData: {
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
}

export function BookingReceipt({ bookingData }: BookingReceiptProps) {
  const [copied, setCopied] = useState(false)

  const copyBookingId = () => {
    navigator.clipboard.writeText(bookingData.bookingId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadReceipt = () => {
    const receiptContent = `
BOOKING CONFIRMATION RECEIPT
================================
Booking ID: ${bookingData.bookingId}
Appointment ID: ${bookingData.appointmentId}
Date: ${new Date().toLocaleDateString()}

PATIENT INFORMATION
-------------------
Name: ${bookingData.patientName}
Email: ${bookingData.patientEmail}
Phone: ${bookingData.patientPhone}

APPOINTMENT DETAILS
-------------------
Date: ${bookingData.appointmentDate}
Time: ${bookingData.appointmentTime}
Doctor: ${bookingData.doctorName}
Type: ${bookingData.consultationType}

BILLING SUMMARY
-------------------
Base Amount: Rs. ${bookingData.baseAmount.toFixed(2)}
Taxes (10%): Rs. ${bookingData.taxes.toFixed(2)}
-------------------
TOTAL AMOUNT: Rs. ${bookingData.totalAmount.toFixed(2)}

Thank you for booking with us!
    `

    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(receiptContent))
    element.setAttribute("download", `Receipt-${bookingData.bookingId}.txt`)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">
      {/* Receipt Header */}
      <div className="bg-gradient-to-r from-[#0097a9] to-[#007a8a] p-8 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold mb-1">Booking Confirmation</h2>
            <p className="text-blue-100">Your appointment has been confirmed</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">✓</div>
          </div>
        </div>
      </div>

      {/* Receipt Content */}
      <div className="p-8">
        {/* Booking ID Section */}
        <div className="mb-8 p-4 bg-blue-50 border border-blue-100 rounded-lg">
          <p className="text-sm text-gray-600 mb-2">Booking Reference ID</p>
          <div className="flex items-center justify-between gap-4">
            <p className="text-2xl font-bold text-gray-900">{bookingData.bookingId}</p>
            <button
              onClick={copyBookingId}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-blue-200 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              {copied ? (
                <>
                  <Check size={18} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={18} />
                  <span>Copy ID</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Patient Information */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-4 border-b pb-3">Patient Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Full Name</p>
              <p className="text-base font-semibold text-gray-900">{bookingData.patientName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Email Address</p>
              <p className="text-base font-semibold text-gray-900">{bookingData.patientEmail}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Phone Number</p>
              <p className="text-base font-semibold text-gray-900">{bookingData.patientPhone}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Appointment ID</p>
              <p className="text-base font-semibold text-gray-900">{bookingData.appointmentId}</p>
            </div>
          </div>
        </div>

        {/* Appointment Details */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-4 border-b pb-3">Appointment Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Date</p>
              <p className="text-base font-semibold text-gray-900">{bookingData.appointmentDate}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Time</p>
              <p className="text-base font-semibold text-gray-900">{bookingData.appointmentTime}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Consulting Doctor</p>
              <p className="text-base font-semibold text-gray-900">{bookingData.doctorName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Consultation Type</p>
              <p className="text-base font-semibold text-gray-900">{bookingData.consultationType}</p>
            </div>
          </div>
        </div>

        {/* Billing Summary */}
        <div className="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Billing Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Consultation Fee</span>
              <span className="font-semibold text-gray-900">Rs. {bookingData.baseAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Taxes (10%)</span>
              <span className="font-semibold text-gray-900">Rs. {bookingData.taxes.toFixed(2)}</span>
            </div>
            <div className="border-t border-gray-300 pt-3 flex justify-between items-center">
              <span className="text-lg font-bold text-gray-900">Total Amount Due</span>
              <span className="text-2xl font-bold" style={{ color: "#0097a9" }}>
                Rs. {bookingData.totalAmount.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg mb-8">
          <p className="text-sm text-gray-700">
            <span className="font-semibold">Note:</span> A confirmation email has been sent to{" "}
            <span className="font-semibold">{bookingData.patientEmail}</span>. You will receive a reminder 24 hours
            before your appointment.
          </p>
        </div>

        {/* Download Button */}
        <button
          onClick={downloadReceipt}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#0097a9] to-[#007a8a] text-white font-semibold rounded-lg hover:shadow-lg transition-all"
        >
          <Download size={20} />
          Download Receipt
        </button>
      </div>
    </div>
  )
}
