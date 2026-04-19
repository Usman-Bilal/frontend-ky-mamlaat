/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient } = require("@prisma/client")
const bcrypt = require("bcryptjs")

const prisma = new PrismaClient()

const doctors = [
  {
    email: "sarah.oncologist@example.com",
    name: "Dr. Sarah Mitchell",
    specialty: "Breast Oncologist",
    hospital: "St. Mary's Medical Center",
    experienceYears: 15,
    fee: 5500,
    rating: 4.8,
    available: true,
    nextSlotNote: "Today 3:00 PM",
    address: "123 Medical Plaza, Suite 456, New York, NY 10001",
    bio: "Breast oncologist focused on early detection and multidisciplinary care.",
    languages: ["English", "Spanish"],
    qualifications: [
      "MD - Harvard Medical School",
      "Fellowship in Surgical Oncology - Memorial Sloan Kettering",
      "Board Certified - American Board of Surgery",
    ],
    schedule: [
      { day: "Monday", slots: ["9:00 AM", "10:30 AM", "2:00 PM", "3:30 PM"] },
      { day: "Tuesday", slots: ["9:00 AM", "11:00 AM", "1:00 PM"] },
      { day: "Wednesday", slots: ["10:00 AM", "2:00 PM", "4:00 PM"] },
      { day: "Thursday", slots: ["9:30 AM", "3:00 PM"] },
      { day: "Friday", slots: ["9:00 AM", "10:30 AM", "2:00 PM", "3:30 PM"] },
    ],
  },
  {
    email: "emily.radiologist@example.com",
    name: "Dr. Emily Rodriguez",
    specialty: "Radiologist",
    hospital: "Mercy Hospital",
    experienceYears: 12,
    fee: 4500,
    rating: 4.7,
    available: true,
    nextSlotNote: "Tomorrow 10:00 AM",
    address: "456 Healthcare Blvd, Suite 789, Los Angeles, CA 90001",
    bio: "Breast imaging specialist; MRI and mammography correlation.",
    languages: ["English", "Spanish"],
    qualifications: [
      "MD - Stanford School of Medicine",
      "Fellowship in Breast Radiology - Johns Hopkins",
      "Board Certified - American Board of Radiology",
    ],
    schedule: [
      { day: "Monday", slots: ["8:00 AM", "1:00 PM", "3:00 PM"] },
      { day: "Tuesday", slots: ["9:00 AM", "2:00 PM"] },
      { day: "Wednesday", slots: ["10:00 AM", "2:00 PM", "4:00 PM"] },
      { day: "Thursday", slots: ["8:30 AM", "1:30 PM"] },
      { day: "Friday", slots: ["9:00 AM", "3:00 PM"] },
    ],
  },
  {
    email: "james.surgeon@example.com",
    name: "Dr. James Chen",
    specialty: "Surgeon",
    hospital: "Boston Medical Center",
    experienceYears: 18,
    fee: 7500,
    rating: 4.9,
    available: false,
    nextSlotNote: "Next week (Mon)",
    address: "789 Surgical Way, Suite 321, Boston, MA 02101",
    bio: "Surgical oncology with emphasis on breast-conserving therapy.",
    languages: ["English", "Mandarin"],
    qualifications: [
      "MD - Yale School of Medicine",
      "Fellowship in Surgical Oncology - Mayo Clinic",
      "Board Certified - American Board of Surgery",
    ],
    schedule: [
      { day: "Monday", slots: [] },
      { day: "Tuesday", slots: ["10:00 AM", "2:00 PM"] },
      { day: "Wednesday", slots: ["9:00 AM", "1:00 PM"] },
      { day: "Thursday", slots: ["10:30 AM", "3:00 PM"] },
      { day: "Friday", slots: ["9:00 AM", "4:00 PM"] },
    ],
  },
  {
    email: "patricia.gp@example.com",
    name: "Dr. Patricia Johnson",
    specialty: "General Physician",
    hospital: "City Medical Clinic",
    experienceYears: 10,
    fee: 3500,
    rating: 4.6,
    available: true,
    nextSlotNote: "Today 5:00 PM",
    address: "321 Community Rd, Suite 654, Chicago, IL 60601",
    bio: "Primary care and preventive screening coordination.",
    languages: ["English", "French"],
    qualifications: [
      "MD - Northwestern University",
      "Preventive Medicine Certification",
      "Board Certified - American Board of Family Medicine",
    ],
    schedule: [
      { day: "Monday", slots: ["9:00 AM", "1:00 PM", "5:00 PM"] },
      { day: "Tuesday", slots: ["10:00 AM", "2:00 PM", "5:30 PM"] },
      { day: "Wednesday", slots: ["9:30 AM", "1:30 PM"] },
      { day: "Thursday", slots: ["9:00 AM", "3:00 PM", "5:00 PM"] },
      { day: "Friday", slots: ["10:00 AM", "2:00 PM"] },
    ],
  },
]

async function main() {
  const passwordHash = bcrypt.hashSync("password123", 10)
  for (const d of doctors) {
    const existing = await prisma.user.findUnique({ where: { email: d.email } })
    if (existing) continue

    await prisma.$transaction(async (tx) => {
      const u = await tx.user.create({
        data: {
          email: d.email,
          passwordHash,
          name: d.name,
          role: "healthcare",
        },
      })
      await tx.healthcareProfile.create({
        data: {
          userId: u.id,
          specialty: d.specialty,
          hospital: d.hospital,
          experienceYears: d.experienceYears,
          fee: d.fee,
          rating: d.rating,
          available: d.available,
          nextSlotNote: d.nextSlotNote,
          address: d.address,
          bio: d.bio,
          languagesJson: JSON.stringify(d.languages),
          qualificationsJson: JSON.stringify(d.qualifications),
          scheduleJson: JSON.stringify(d.schedule),
        },
      })
    })
  }
  // eslint-disable-next-line no-console
  console.log("Demo providers ensured (sign in with any seeded email, password: password123)")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
