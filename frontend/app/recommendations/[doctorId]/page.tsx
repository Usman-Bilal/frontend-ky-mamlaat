"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ConfirmBookingButton } from "@/components/confirm-booking-button"
import { ArrowLeft, Star, MapPin, Phone, Globe, Award, MessageCircle, Video } from "lucide-react"
import type { DirectoryDoctor } from "@/lib/directory-doctor"
import { getCurrentUser } from "@/lib/auth"

export default function DoctorProfilePage() {
  const params = useParams()
  const doctorId = params.doctorId as string
  const [doctor, setDoctor] = useState<DirectoryDoctor | null>(undefined)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [patient, setPatient] = useState(() => getCurrentUser())

  useEffect(() => {
    setPatient(getCurrentUser())
  }, [])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const res = await fetch(`/api/healthcare/${doctorId}`, { credentials: "include" })
      const data = await res.json().catch(() => ({}))
      if (cancelled) return
      if (!res.ok) setDoctor(null)
      else setDoctor(data as DirectoryDoctor)
    })()
    return () => {
      cancelled = true
    }
  }, [doctorId])

  const handleBookSlot = (slot: string) => {
    setSelectedSlot(slot)
    setShowBookingModal(true)
  }

  if (doctor === undefined) {
    return (
      <div className="min-h-screen bg-background dark:bg-slate-950">
        <div className="flex justify-center py-24">
          <div className="h-12 w-12 animate-spin rounded-full border-2 border-teal-600 border-t-transparent" />
        </div>
      </div>
    )
  }

  if (!doctor) {
    return (
      <div className="min-h-screen bg-background dark:bg-slate-950">
        <div className="mx-auto max-w-4xl px-4 py-12">
          <Link href="/recommendations" className="mb-6 flex items-center gap-2 text-blue-600">
            <ArrowLeft size={18} />
            Back
          </Link>
          <div className="text-center">
            <p className="text-muted-foreground text-lg">Specialist not found</p>
          </div>
        </div>
      </div>
    )
  }

  const parts = doctor.name.trim().split(/\s+/).filter(Boolean)
  const initial =
    parts.length >= 2 ? (parts[parts.length - 1]![0] ?? "?").toUpperCase() : (parts[0]?.[0] ?? "?").toUpperCase()

  return (
    <div className="min-h-screen bg-background dark:bg-slate-950">
      <div className="mx-auto max-w-4xl px-4 py-4">
        <Link href="/recommendations" className="mb-6 flex items-center gap-2 text-blue-600 hover:text-blue-700">
          <ArrowLeft size={18} />
          Back to Specialists
        </Link>
      </div>

      <div className="mx-auto max-w-4xl space-y-8 px-4 py-8">
        <div className="bg-card border-border rounded-lg border p-8">
          <div className="flex flex-col gap-8 md:flex-row">
            <div className="flex h-32 w-32 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 text-5xl font-bold text-white">
              {initial}
            </div>
            <div className="flex-1">
              <h1 className="mb-2 text-3xl font-bold">{doctor.name}</h1>
              <p className="mb-4 text-lg font-semibold text-amber-600">{doctor.specialty}</p>

              <div className="mb-4 flex flex-wrap gap-4">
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

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  disabled
                  className="flex cursor-not-allowed items-center gap-2 rounded-lg bg-gray-200 px-4 py-2 font-medium text-gray-600 opacity-60"
                >
                  <Phone size={18} />
                  Call
                </button>
                <button
                  type="button"
                  disabled
                  className="flex cursor-not-allowed items-center gap-2 rounded-lg bg-gray-200 px-4 py-2 font-medium text-gray-600 opacity-60"
                >
                  <MessageCircle size={18} />
                  WhatsApp
                </button>
                <button
                  type="button"
                  disabled
                  className="flex cursor-not-allowed items-center gap-2 rounded-lg bg-gray-200 px-4 py-2 font-medium text-gray-600 opacity-60"
                >
                  <Video size={18} />
                  Video Consult
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border-border rounded-lg border p-6">
          <h2 className="mb-4 text-2xl font-bold">About</h2>
          <p className="text-foreground mb-4 leading-relaxed">
            {doctor.bio ||
              `${doctor.name} is a ${doctor.specialty} at ${doctor.hospital}, listed in this app’s provider directory.`}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-card border-border rounded-lg border p-6">
            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold">
              <Award size={24} className="text-blue-500" />
              Qualifications
            </h3>
            {doctor.qualifications.length > 0 ? (
              <ul className="space-y-3">
                {doctor.qualifications.map((qual, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="font-bold text-blue-500">✓</span>
                    <span className="text-foreground">{qual}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground text-sm">No qualifications on file yet.</p>
            )}
          </div>

          <div className="bg-card border-border space-y-6 rounded-lg border p-6">
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-lg font-bold">
                <MapPin size={20} className="text-amber-500" />
                Location
              </h3>
              <p className="text-foreground font-medium">{doctor.hospital}</p>
              {doctor.address && <p className="text-muted-foreground text-sm">{doctor.address}</p>}
            </div>

            <div>
              <h3 className="mb-3 flex items-center gap-2 text-lg font-bold">
                <Globe size={20} className="text-green-500" />
                Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {(doctor.languages.length ? doctor.languages : ["English"]).map((lang, idx) => (
                  <span key={idx} className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border-border rounded-lg border p-6">
          <h2 className="mb-6 text-2xl font-bold">Available time slots</h2>
          {doctor.schedule.length > 0 ? (
            <div className="space-y-4">
              {doctor.schedule.map((daySchedule, idx) => (
                <div key={idx}>
                  <h3 className="mb-3 text-lg font-semibold">{daySchedule.day}</h3>
                  {daySchedule.slots.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                      {daySchedule.slots.map((slot, slotIdx) => (
                        <button
                          key={slotIdx}
                          type="button"
                          onClick={() => handleBookSlot(`${daySchedule.day} ${slot}`)}
                          className="rounded-lg border border-blue-500 px-4 py-2 font-medium text-blue-600 transition-all hover:bg-blue-50 dark:hover:bg-blue-950"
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
          ) : (
            <p className="text-muted-foreground text-sm">Schedule is managed in your profile; no public slots yet.</p>
          )}
        </div>

        <div className="bg-card border-border rounded-lg border p-6">
          <h2 className="mb-4 text-2xl font-bold">Patient reviews</h2>
          <p className="text-muted-foreground text-sm">
            Reviews can be wired to the database later; bookings and shared clinical activity are available on the
            provider dashboard.
          </p>
        </div>
      </div>

      {showBookingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-card w-full max-w-md rounded-lg p-8">
            <h3 className="mb-4 text-2xl font-bold">Confirm Booking</h3>
            <div className="bg-muted mb-6 rounded-lg p-4">
              <p className="text-muted-foreground mb-1 text-sm">Selected time slot</p>
              <p className="text-lg font-semibold">{selectedSlot}</p>
              <p className="text-muted-foreground mt-2 text-xs">Doctor: {doctor.name}</p>
              <p className="text-muted-foreground text-xs">Fee: Rs. {doctor.fee}</p>
            </div>
            {patient?.role !== "patient" && (
              <p className="mb-4 text-sm text-amber-800">Sign in as a patient to complete a booking.</p>
            )}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowBookingModal(false)}
                className="hover:bg-muted flex-1 rounded-lg border border-border px-4 py-2 font-medium"
              >
                Cancel
              </button>
              {doctor && selectedSlot && patient?.role === "patient" && (
                <ConfirmBookingButton
                  doctorUserId={doctor.id}
                  doctorName={doctor.name}
                  consultationType="Video Consultation"
                  appointmentDate={selectedSlot.split(" ").slice(0, -1).join(" ")}
                  appointmentTime={selectedSlot.split(" ").pop() || "10:00 AM"}
                  patientName={patient.name}
                  patientEmail={patient.email}
                  patientPhone={patient.phone || ""}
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
