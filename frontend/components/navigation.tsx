"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { getCurrentUser, logout } from "@/lib/auth"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const isHomePage = pathname === "/"

  useEffect(() => {
    setUser(getCurrentUser())
  }, [pathname])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleLogout = () => {
    logout()
    setUser(null)
    window.location.href = "/"
  }

  const closeMenu = () => {
    setIsOpen(false)
  }

  return (
    <nav className={`bg-white text-gray-900 sticky top-0 z-50 shadow-md transition-all duration-300 border-b border-gray-100 ${
      isHomePage && !isScrolled ? "py-2" : "py-0"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center transition-all duration-300 ${
          isHomePage && !isScrolled ? "h-20 sm:h-24" : "h-16"
        }`}>
          <Link 
            href="/" 
            className="flex items-center gap-2 sm:gap-3 font-bold text-lg sm:text-2xl hover:opacity-90 transition-all duration-300 active:scale-95 touch-manipulation"
            aria-label="Go to homepage"
          >
            <Logo
              size={isHomePage && !isScrolled ? 48 : 36}
              className="transition-all duration-300"
            />
            <span className={`hidden sm:inline font-bold tracking-tight transition-all duration-300 ${
              isHomePage && !isScrolled ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
            }`}>
              <span className="text-teal-700">Cancer</span>
              <span className="text-gray-900">Predict</span>
              <span className="text-pink-500 ml-0.5 font-semibold text-[0.65em] align-super">AI</span>
            </span>
            <span className={`sm:hidden font-bold tracking-tight transition-all duration-300 ${
              isHomePage && !isScrolled ? "text-lg" : "text-base"
            }`}>
              <span className="text-teal-700">Cancer</span>
              <span className="text-gray-900">Predict</span>
              <span className="text-pink-500 ml-0.5 font-semibold text-[0.6em] align-super">AI</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="hover:text-teal-600 transition font-medium">
              Home
            </Link>
            <Link
              href="/scan"
              className="font-semibold text-teal-800 hover:text-teal-600 transition whitespace-nowrap"
            >
              Imaging analysis
            </Link>
            <Link
              href="/medical-report-analysis"
              className="hover:text-teal-600 transition font-medium text-gray-700 whitespace-nowrap"
            >
              Medical report analysis
            </Link>
            <Link href="/#workspace" className="hover:text-teal-600 transition font-medium">
              Workspace
            </Link>
            <Link href="/how-it-works" className="hover:text-teal-600 transition font-medium">
              How It Works
            </Link>

            {user ? (
              <>
                <Button onClick={handleLogout} variant="outline" size="sm" className="ml-2">
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/signin">
                  <Button variant="outline" size="sm" className="border-gray-300">
                    Sign In
                  </Button>
                </Link>
                <Link href="/recommendations">
                  <Button
                    size="sm"
                    className="bg-teal-600 hover:bg-teal-700 text-white"
                  >
                    Book Now
                  </Button>
                </Link>
              </>
            )}
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <Link href="/" className="hover:text-teal-600 transition font-medium" onClick={closeMenu}>
              Home
            </Link>
            <Link
              href="/scan"
              className="font-semibold text-teal-800 hover:text-teal-600 transition"
              onClick={closeMenu}
            >
              Imaging analysis
            </Link>
            <Link
              href="/medical-report-analysis"
              className="hover:text-teal-600 transition font-medium text-gray-700"
              onClick={closeMenu}
            >
              Medical report analysis
            </Link>
            <Link href="/#workspace" className="hover:text-teal-600 transition font-medium" onClick={closeMenu}>
              Workspace
            </Link>
            <Link href="/how-it-works" className="hover:text-teal-600 transition font-medium" onClick={closeMenu}>
              How It Works
            </Link>

            {user ? (
              <>
                <Button onClick={() => { handleLogout(); closeMenu(); }} variant="outline" size="sm">
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/signin" onClick={closeMenu}>
                  <Button variant="outline" size="sm" className="w-full border-gray-300">
                    Sign In
                  </Button>
                </Link>
                <Link href="/recommendations" onClick={closeMenu}>
                  <Button
                    size="sm"
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white"
                  >
                    Book Now
                  </Button>
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
