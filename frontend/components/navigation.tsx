"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { getCurrentUser, logout, setCurrentUser, type User } from "@/lib/auth"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"

export type NavigationProps = {
  /** From root layout (cookie session) so the bar never flashes logged-out on navigation or first paint. */
  initialUser: User | null
}

export function Navigation({ initialUser }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [user, setUser] = useState<User | null>(initialUser)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const isMarketingHome = pathname === "/"
  const homeHref = user?.role === "healthcare" ? "/healthcare" : user?.role === "patient" ? "/patient" : "/"
  const workspaceHref = user?.role === "patient" ? "/patient#workspace" : "/#workspace"

  useEffect(() => {
    setUser(initialUser)
  }, [initialUser?.id, initialUser?.role])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch("/api/auth/me", { credentials: "include" })
        const data = await res.json().catch(() => ({}))
        if (cancelled) return
        if (res.ok && data.user) {
          setCurrentUser(data.user)
          setUser(data.user)
        } else {
          setCurrentUser(null)
          setUser(null)
        }
      } catch {
        if (!cancelled) setUser(getCurrentUser())
      }
    })()
    return () => {
      cancelled = true
    }
  }, [pathname])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "include" })
    } catch {
      // still clear client session
    }
    logout()
    setUser(null)
    window.location.href = "/"
  }

  const closeMenu = () => {
    setIsOpen(false)
  }

  return (
    <nav
      className={cn(
        "sticky top-0 z-50 border-b border-gray-100 bg-white/95 text-gray-900 shadow-md backdrop-blur-md transition-all duration-300 dark:border-slate-800 dark:bg-slate-950/95 dark:text-slate-100",
        isMarketingHome && !isScrolled ? "py-2" : "py-0",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center gap-4 px-4 sm:gap-5 sm:px-6 lg:gap-6 lg:px-8",
          isMarketingHome && !isScrolled ? "min-h-[4.5rem] sm:min-h-[5.5rem]" : "min-h-16",
        )}
      >
        <Link
          href={homeHref}
          className="flex shrink-0 items-center gap-2 touch-manipulation font-bold transition-all duration-300 hover:opacity-90 active:scale-95 sm:gap-3 sm:pr-2"
          aria-label="Go to home"
        >
          <Logo
            size={isMarketingHome && !isScrolled ? 48 : 36}
            className="text-slate-800 transition-all duration-300 dark:text-slate-200"
          />
          <span
            className={`hidden font-bold tracking-tight transition-all duration-300 sm:inline ${
              isMarketingHome && !isScrolled ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
            }`}
          >
            <span className="text-teal-700 dark:text-teal-400">Cancer</span>
            <span className="text-gray-900 dark:text-white">Predict</span>
            <span className="ml-0.5 align-super text-[0.65em] font-semibold text-pink-500 dark:text-pink-400">AI</span>
          </span>
          <span
            className={`font-bold tracking-tight transition-all duration-300 sm:hidden ${
              isMarketingHome && !isScrolled ? "text-lg" : "text-base"
            }`}
          >
            <span className="text-teal-700 dark:text-teal-400">Cancer</span>
            <span className="text-gray-900 dark:text-white">Predict</span>
            <span className="ml-0.5 align-super text-[0.6em] font-semibold text-pink-500 dark:text-pink-400">AI</span>
          </span>
        </Link>

        <div
          className={cn(
            "hidden min-w-0 flex-1 items-center gap-x-2.5 overflow-x-auto overflow-y-hidden whitespace-nowrap py-1 [scrollbar-width:thin] md:flex",
            "lg:gap-x-3.5 xl:gap-x-4",
            "[-ms-overflow-style:none] [scrollbar-color:rgba(148,163,184,0.5)_transparent] dark:[scrollbar-color:rgba(71,85,105,0.6)_transparent]",
            "[&::-webkit-scrollbar]:h-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300/80 dark:[&::-webkit-scrollbar-thumb]:bg-slate-600",
          )}
        >
          <Link
            href={homeHref}
            className={cn(
              "inline-flex shrink-0 whitespace-nowrap font-medium transition hover:text-teal-600 dark:hover:text-teal-400",
              (user?.role === "healthcare" && pathname === "/healthcare") ||
                (user?.role === "patient" && pathname === "/patient") ||
                (!user && pathname === "/")
                ? "text-teal-800 underline decoration-teal-600/50 underline-offset-8 dark:text-teal-300 dark:decoration-teal-500/50"
                : "",
            )}
          >
            Home
          </Link>
          {user?.role !== "healthcare" && (
            <>
              <Link
                href="/scan"
                className="inline-flex shrink-0 whitespace-nowrap font-semibold text-teal-800 transition hover:text-teal-600 dark:text-teal-300 dark:hover:text-teal-400"
              >
                Imaging analysis
              </Link>
              <Link
                href="/medical-report-analysis"
                className="inline-flex shrink-0 whitespace-nowrap font-medium text-gray-700 transition hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-400"
              >
                Medical report analysis
              </Link>
              <Link
                href={workspaceHref}
                className="inline-flex shrink-0 whitespace-nowrap font-medium transition hover:text-teal-600 dark:hover:text-teal-400"
              >
                Workspace
              </Link>
            </>
          )}
          {user?.role === "healthcare" && (
            <Link
              href="/professional"
              className={cn(
                "inline-flex shrink-0 whitespace-nowrap font-semibold transition hover:text-teal-600 dark:hover:text-teal-400",
                pathname.startsWith("/professional")
                  ? "text-teal-800 underline decoration-teal-600/50 underline-offset-8 dark:text-teal-300 dark:decoration-teal-500/50"
                  : "text-teal-800 dark:text-teal-300",
              )}
            >
              Provider dashboard
            </Link>
          )}
          {user?.role === "patient" && (
            <>
              <Link
                href="/recommendations"
                className="inline-flex shrink-0 whitespace-nowrap font-medium transition hover:text-teal-600 dark:hover:text-teal-400"
              >
                Specialists
              </Link>
              <Link
                href="/patient/records"
                className={cn(
                  "inline-flex shrink-0 whitespace-nowrap font-medium transition hover:text-teal-600 dark:hover:text-teal-400",
                  pathname.startsWith("/patient/records")
                    ? "text-teal-800 underline decoration-teal-600/50 underline-offset-8 dark:text-teal-300 dark:decoration-teal-500/50"
                    : "",
                )}
              >
                My records
              </Link>
            </>
          )}
          <Link
            href="/how-it-works"
            className="inline-flex shrink-0 whitespace-nowrap pr-1 font-medium transition hover:text-teal-600 dark:hover:text-teal-400"
          >
            How It Works
          </Link>
        </div>

        <div className="ml-auto hidden shrink-0 items-center gap-3 md:flex">
          <ThemeToggle />
          {user ? (
            <Button
              onClick={() => void handleLogout()}
              variant="outline"
              size="sm"
              className="border-gray-300 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              Logout
            </Button>
          ) : (
            <>
              <Link href="/signin">
                <Button variant="outline" size="sm" className="border-gray-300 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800">
                  Sign In
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="sm" className="bg-teal-600 text-white hover:bg-teal-700 dark:bg-teal-600 dark:hover:bg-teal-500">
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-md p-2 text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-slate-100 px-4 pb-4 pt-4 dark:border-slate-800 sm:px-6 md:hidden animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:px-8">
            <Link
              href={homeHref}
              className={cn(
                "font-medium transition hover:text-teal-600 dark:hover:text-teal-400",
                (user?.role === "healthcare" && pathname === "/healthcare") ||
                  (user?.role === "patient" && pathname === "/patient") ||
                  (!user && pathname === "/")
                  ? "text-teal-800 underline decoration-teal-600/50 underline-offset-8 dark:text-teal-300 dark:decoration-teal-500/50"
                  : "",
              )}
              onClick={closeMenu}
            >
              Home
            </Link>
            {user?.role !== "healthcare" && (
              <>
                <Link
                  href="/scan"
                  className="font-semibold text-teal-800 transition hover:text-teal-600 dark:text-teal-300 dark:hover:text-teal-400"
                  onClick={closeMenu}
                >
                  Imaging analysis
                </Link>
                <Link
                  href="/medical-report-analysis"
                  className="font-medium text-gray-700 transition hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-400"
                  onClick={closeMenu}
                >
                  Medical report analysis
                </Link>
                <Link href={workspaceHref} className="font-medium transition hover:text-teal-600 dark:hover:text-teal-400" onClick={closeMenu}>
                  Workspace
                </Link>
              </>
            )}
            {user?.role === "healthcare" && (
              <Link
                href="/professional"
                className={cn(
                  "font-semibold transition hover:text-teal-600 dark:hover:text-teal-400",
                  pathname.startsWith("/professional")
                    ? "text-teal-800 underline decoration-teal-600/50 underline-offset-8 dark:text-teal-300 dark:decoration-teal-500/50"
                    : "text-teal-800 dark:text-teal-300",
                )}
                onClick={closeMenu}
              >
                Provider dashboard
              </Link>
            )}
            {user?.role === "patient" && (
              <>
                <Link href="/recommendations" className="font-medium transition hover:text-teal-600 dark:hover:text-teal-400" onClick={closeMenu}>
                  Specialists
                </Link>
                <Link
                  href="/patient/records"
                  className={cn(
                    "font-medium transition hover:text-teal-600 dark:hover:text-teal-400",
                    pathname.startsWith("/patient/records")
                      ? "text-teal-800 underline decoration-teal-600/50 underline-offset-8 dark:text-teal-300 dark:decoration-teal-500/50"
                      : "",
                  )}
                  onClick={closeMenu}
                >
                  My records
                </Link>
              </>
            )}
            <Link href="/how-it-works" className="font-medium transition hover:text-teal-600 dark:hover:text-teal-400" onClick={closeMenu}>
              How It Works
            </Link>

            {user ? (
              <Button
                onClick={() => {
                  void handleLogout()
                  closeMenu()
                }}
                variant="outline"
                size="sm"
                className="dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Logout
              </Button>
            ) : (
              <>
                <Link href="/signin" onClick={closeMenu}>
                  <Button variant="outline" size="sm" className="w-full border-gray-300 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800">
                    Sign In
                  </Button>
                </Link>
                <Link href="/signup" onClick={closeMenu}>
                  <Button size="sm" className="w-full bg-teal-600 text-white hover:bg-teal-700 dark:bg-teal-600 dark:hover:bg-teal-500">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
