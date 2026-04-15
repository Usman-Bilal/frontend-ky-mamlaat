"use client"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { ConfirmBookingButton } from "@/components/confirm-booking-button"
import { ArrowLeft, Star, MapPin, Phone, Globe, Award, MessageCircle, Video } from "lucide-react"
import { dummyDoctors } from "@/lib/dummy-data"
import { useParams } from "next/navigation"

export default function DoctorProfilePage() {
  const router = useRouter()
  const params = useParams()
  const doctorId = params.doctorId as string
  const doctor = dummyDoctors.find((d) => d.id === doctorId)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [showBookingModal, setShowBookingModal] = useState(false)

  if (!doctor) {
    return (
      <div className="min-h-screen bg-background dark:bg-slate-950">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 py-12">
          <Link href="/recommendations" className="flex items-center gap-2 text-blue-600 mb-6">
            <ArrowLeft size={18} />
            Back
          </Link>
          <div className="text-center">
            <p className="text-muted-foreground text-lg">Doctor not found</p>
          </div>
        </div>
      </div>
    )
  }

  const handleBookSlot = (slot: string) => {
    setSelectedSlot(slot)
    setShowBookingModal(true)
  }

  return (
    <div className="min-h-screen bg-background dark:bg-slate-950">
      <Navigation />

      {/* Breadcrumb */}
      <div className="max-w-4xl mx-auto px-4 py-4">
        <Link href="/recommendations" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
          <ArrowLeft size={18} />
          Back to Specialists
        </Link>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Doctor Header */}
        <div className="bg-card border border-border rounded-lg p-8">
          <div className="flex gap-8 flex-col md:flex-row">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-5xl font-bold text-white flex-shrink-0">
              {doctor.name.split(" ")[1][0]}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{doctor.name}</h1>
              <p className="text-amber-600 font-semibold text-lg mb-4">{doctor.specialty}</p>

              <div className="flex flex-wrap gap-4 mb-4">
                <div>
                  <p className="text-muted-foreground text-sm">Rating</p>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={18}
                          className={
                            i < Math.floor(doctor.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                          }
                        />
                      ))}
                    </div>
                    <span className="font-semibold">{doctor.rating}</span>
                  </div>
                </div>

                <div>
                  <p className="text-muted-foreground text-sm">Experience</p>
                  <p className="font-semibold">{doctor.experienceYears} years</p>
                </div>

                <div>
                  <p className="text-muted-foreground text-sm">Consultation Fee</p>
                  <p className="font-semibold">Rs. {doctor.fee.toLocaleString()}</p>
                </div>
              </div>

              <div className="flex gap-3 flex-wrap">
                <button
                  disabled
                  className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-600 rounded-lg font-medium opacity-60 cursor-not-allowed"
                >
                  <Phone size={18} />
                  Call
                </button>
                <button
                  disabled
                  className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-600 rounded-lg font-medium opacity-60 cursor-not-allowed"
                >
                  <MessageCircle size={18} />
                  WhatsApp
                </button>
                <button
                  disabled
                  className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-600 rounded-lg font-medium opacity-60 cursor-not-allowed"
                >
                  <Video size={18} />
                  Video Consult
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* About Doctor */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">About Doctor</h2>
          <p className="text-foreground leading-relaxed mb-4">
            {doctor.name} is a highly qualified {doctor.specialty} with {doctor.experienceYears} years of clinical
            experience. Specializing in breast cancer detection and treatment, Dr. {doctor.name.split(" ")[1]} is
            committed to providing comprehensive, patient-centered care with the latest medical advances.
          </p>
          <p className="text-foreground leading-relaxed">
            With a track record of excellent patient outcomes and a rating of {doctor.rating}/5, Dr.{" "}
            {doctor.name.split(" ")[1]}
            is recognized as a trusted healthcare provider in the field. Fluent in {doctor.languages.join(" and ")},
            they ensure effective communication with diverse patient populations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Qualifications */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Award size={24} className="text-blue-500" />
              Qualifications
            </h3>
            <ul className="space-y-3">
              {doctor.qualifications.map((qual, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="text-blue-500 font-bold">✓</span>
                  <span className="text-foreground">{qual}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Languages */}
          <div className="bg-card border border-border rounded-lg p-6 space-y-6">
            <div>
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <MapPin size={20} className="text-amber-500" />
                Location
              </h3>
              <p className="text-foreground font-medium">{doctor.hospital}</p>
              <p className="text-muted-foreground text-sm">{doctor.address}</p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <Globe size={20} className="text-green-500" />
                Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {doctor.languages.map((lang, idx) => (
                  <span key={idx} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Available Time Slots */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Available Time Slots</h2>
          <div className="space-y-4">
            {doctor.schedule.map((daySchedule, idx) => (
              <div key={idx}>
                <h3 className="font-semibold mb-3 text-lg">{daySchedule.day}</h3>
                {daySchedule.slots.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {daySchedule.slots.map((slot, slotIdx) => (
                      <button
                        key={slotIdx}
                        onClick={() => handleBookSlot(`${daySchedule.day} ${slot}`)}
                        className="px-4 py-2 border border-blue-500 text-blue-600 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-950 transition-all font-medium"
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-sm">No available slots</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Patient Reviews</h2>
          <div className="space-y-6">
            {doctor.reviews.map((review, idx) => (
              <div key={idx} className="pb-6 border-b border-border last:border-b-0 last:pb-0">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold">{review.author}</p>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg p-8 max-w-md w-full">
            <h3 className="text-2xl font-bold mb-4">Confirm Booking</h3>
            <div className="bg-muted rounded-lg p-4 mb-6">
              <p className="text-muted-foreground text-sm mb-1">Selected Time Slot</p>
              <p className="font-semibold text-lg">{selectedSlot}</p>
              <p className="text-muted-foreground text-xs mt-2">Doctor: {doctor?.name}</p>
              <p className="text-muted-foreground text-xs">Fee: Rs. {doctor?.fee}</p>
            </div>
            <p className="text-muted-foreground mb-6 text-sm">
              Click below to proceed to payment and confirm your appointment.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowBookingModal(false)}
                className="flex-1 px-4 py-2 border border-border rounded-lg font-medium hover:bg-muted"
              >
                Cancel
              </button>
              {doctor && selectedSlot && (
                <ConfirmBookingButton
                  doctorName={doctor.name}
                  doctorId={doctor.id}
                  consultationType="Video Consultation"
                  appointmentDate={selectedSlot.split(" ").slice(0, -1).join(" ")}
                  appointmentTime={selectedSlot.split(" ").pop() || "10:00 AM"}
                  patientName="Patient"
                  patientEmail="patient@example.com"
                  patientPhone="+92 300 1234567"
                  baseAmount={doctor.fee}
                  className="flex-1"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
