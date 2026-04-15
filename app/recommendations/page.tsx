"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { ArrowLeft, Star, MapPin, Calendar } from "lucide-react"
import { dummyDoctors } from "@/lib/dummy-data"

export default function RecommendationsPage() {
  const router = useRouter()
  const [specialty, setSpecialty] = useState("All")
  const [availability, setAvailability] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const specialties = ["All", "Breast Oncologist", "Radiologist", "Surgeon", "General Physician"]

  const filteredDoctors = dummyDoctors.filter((doctor) => {
    const matchSpecialty = specialty === "All" || doctor.specialty === specialty
    const matchAvailability =
      availability === "All" || (availability === "Available" ? doctor.available : !doctor.available)
    const matchSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchSpecialty && matchAvailability && matchSearch
  })

  const handleBack = () => {
    router.push("/results")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <Navigation />

      {/* Back Button */}
      <div className="max-w-6xl mx-auto px-4 py-4">
        <button
          onClick={handleBack}
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium hover:underline transition-colors"
        >
          <ArrowLeft size={18} />
          Back to Results
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2 text-slate-900 dark:text-white">Recommended Specialists</h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Find and consult with qualified healthcare professionals
          </p>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-6 shadow-sm">
          {/* Specialty Filter */}
          <div>
            <label className="block text-sm font-medium mb-2 text-slate-900 dark:text-white">Specialty</label>
            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
            >
              {specialties.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </select>
          </div>

          {/* Availability Filter */}
          <div>
            <label className="block text-sm font-medium mb-2 text-slate-900 dark:text-white">Availability</label>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
            >
              <option value="All">All</option>
              <option value="Available">Available Today</option>
              <option value="Unavailable">Not Available</option>
            </select>
          </div>

          {/* Search */}
          <div>
            <label className="block text-sm font-medium mb-2 text-slate-900 dark:text-white">Search by Name</label>
            <input
              type="text"
              placeholder="Dr. Name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400"
            />
          </div>
        </div>

        {/* Doctor Cards Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="p-6">
                  {/* Header with avatar */}
                  <div className="flex gap-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-2xl font-bold text-white">
                      {doctor.name.split(" ")[1][0]}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{doctor.name}</h3>
                      <p className="text-blue-600 dark:text-blue-400 font-medium text-sm">{doctor.specialty}</p>
                      <div className="flex items-center gap-1 mt-1">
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
                        <span className="text-sm text-slate-600 dark:text-slate-400 ml-1">{doctor.rating}</span>
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 mb-4 text-sm text-slate-700 dark:text-slate-300">
                    <div className="flex items-start gap-2">
                      <MapPin size={16} className="text-slate-500 dark:text-slate-400 mt-0.5" />
                      <span>{doctor.hospital}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-slate-500 dark:text-slate-400" />
                      <span>{doctor.experienceYears} years experience</span>
                    </div>
                  </div>

                  {/* Availability Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">Next Available</p>
                      <p className="font-semibold text-slate-900 dark:text-white">{doctor.nextSlot}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        doctor.available
                          ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                          : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-400"
                      }`}
                    >
                      {doctor.available ? "Available" : "Unavailable"}
                    </span>
                  </div>

                  {/* Consultation Fee */}
                  <div className="mb-4 pb-4 border-b border-slate-200 dark:border-slate-700">
                    <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">Consultation Fee</p>
                    <p className="text-xl font-bold text-slate-900 dark:text-white">Rs. {doctor.fee.toLocaleString()}</p>
                  </div>

                  {/* View Profile Button */}
                  <Link href={`/recommendations/${doctor.id}`}>
                    <button className="w-full px-4 py-2 text-white rounded-lg font-medium transition-all" style={{ backgroundColor: "#0097a9" }} onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#007a8a")} onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#0097a9")}>
                      View Profile
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg">
            <p className="text-slate-600 dark:text-slate-400 text-lg">No doctors found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  )
}
