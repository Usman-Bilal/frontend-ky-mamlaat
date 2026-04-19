"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Star, MapPin, Calendar } from "lucide-react"
import type { DirectoryDoctor } from "@/lib/directory-doctor"

export default function RecommendationsPage() {
  const router = useRouter()
  const [doctors, setDoctors] = useState<DirectoryDoctor[]>([])
  const [loadError, setLoadError] = useState<string | null>(null)
  const [specialty, setSpecialty] = useState("All")
  const [availability, setAvailability] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const res = await fetch("/api/healthcare/directory", { credentials: "include" })
      const data = await res.json().catch(() => ({}))
      if (cancelled) return
      if (!res.ok) {
        setLoadError(typeof data.error === "string" ? data.error : "Could not load specialists")
        return
      }
      setDoctors(Array.isArray(data.doctors) ? data.doctors : [])
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const specialties = useMemo(() => {
    const set = new Set<string>()
    for (const d of doctors) set.add(d.specialty)
    return ["All", ...[...set].sort()]
  }, [doctors])

  const filteredDoctors = doctors.filter((doctor) => {
    const matchSpecialty = specialty === "All" || doctor.specialty === specialty
    const matchAvailability =
      availability === "All" || (availability === "Available" ? doctor.available : !doctor.available)
    const matchSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchSpecialty && matchAvailability && matchSearch
  })

  const handleBack = () => {
    router.push("/results")
  }

  const nameInitial = (name: string) => {
    const parts = name.trim().split(/\s+/).filter(Boolean)
    if (parts.length >= 2) return (parts[parts.length - 1]![0] ?? "?").toUpperCase()
    return (parts[0]?.[0] ?? "?").toUpperCase()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-4">
        <button
          type="button"
          onClick={handleBack}
          className="mb-6 inline-flex items-center gap-2 font-medium text-blue-600 transition-colors hover:text-blue-700 hover:underline"
        >
          <ArrowLeft size={18} />
          Back to Results
        </button>
      </div>

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
        <div>
          <h1 className="mb-2 text-4xl font-bold text-slate-900 dark:text-white">Recommended Specialists</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Registered healthcare professionals in this app (database-backed directory).
          </p>
        </div>

        {loadError && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            {loadError}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800 md:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Specialty</label>
            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            >
              {specialties.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Availability</label>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            >
              <option value="All">All</option>
              <option value="Available">Available Today</option>
              <option value="Unavailable">Not Available</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Search by Name</label>
            <input
              type="text"
              placeholder="Name…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-slate-900 placeholder-slate-400 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            />
          </div>
        </div>

        {filteredDoctors.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="overflow-hidden rounded-lg border border-slate-200 bg-white transition-all hover:shadow-lg dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="p-6">
                  <div className="mb-4 flex gap-4">
                    <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 text-2xl font-bold text-white">
                      {nameInitial(doctor.name)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{doctor.name}</h3>
                      <p className="text-sm font-medium text-blue-600 dark:text-blue-400">{doctor.specialty}</p>
                      <div className="mt-1 flex items-center gap-1">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className={
                                i < Math.floor(doctor.rating)
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-slate-300 dark:text-slate-600"
                              }
                            />
                          ))}
                        </div>
                        <span className="ml-1 text-sm text-slate-600 dark:text-slate-400">{doctor.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <div className="flex items-start gap-2">
                      <MapPin size={16} className="mt-0.5 flex-shrink-0 text-slate-500 dark:text-slate-400" />
                      <span>{doctor.hospital}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-slate-500 dark:text-slate-400" />
                      <span>{doctor.experienceYears} years experience</span>
                    </div>
                  </div>

                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="mb-1 text-xs text-slate-600 dark:text-slate-400">Next availability</p>
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {doctor.nextSlotNote?.trim() || "See schedule"}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-medium ${
                        doctor.available
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                          : "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-400"
                      }`}
                    >
                      {doctor.available ? "Available" : "Unavailable"}
                    </span>
                  </div>

                  <div className="mb-4 border-b border-slate-200 pb-4 dark:border-slate-700">
                    <p className="mb-1 text-xs text-slate-600 dark:text-slate-400">Consultation Fee</p>
                    <p className="text-xl font-bold text-slate-900 dark:text-white">Rs. {doctor.fee.toLocaleString()}</p>
                  </div>

                  <Link href={`/recommendations/${doctor.id}`}>
                    <button
                      type="button"
                      className="w-full rounded-lg px-4 py-2 font-medium text-white transition-all"
                      style={{ backgroundColor: "#0097a9" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#007a8a"
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "#0097a9"
                      }}
                    >
                      View Profile
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-slate-200 bg-white py-12 text-center dark:border-slate-700 dark:bg-slate-800">
            <p className="text-lg text-slate-600 dark:text-slate-400">
              {doctors.length === 0 && !loadError
                ? "No specialists in the database yet. Run `npm run db:seed` to load demo providers."
                : "No doctors found matching your criteria"}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
