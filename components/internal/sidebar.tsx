"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Building2,
  Phone,
  BarChart3,
  CreditCard,
  Users,
  Activity,
  Settings,
  Menu,
  X,
  ChevronDown,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useState } from "react"

const navItems = [
  { href: "/internal", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/internal/hotels", icon: Building2, label: "Hotels" },
  { href: "/internal/numbers", icon: Phone, label: "Numbers" },
  { href: "/internal/metrics", icon: BarChart3, label: "Metrics" },
  { href: "/internal/billing", icon: CreditCard, label: "Billing" },
  { href: "/internal/team", icon: Users, label: "Team" },
  { href: "/internal/activity", icon: Activity, label: "Activity" },
  { href: "/internal/settings", icon: Settings, label: "Settings" },
]

export function InternalSidebar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-emerald-800 border-b border-emerald-700 z-50 flex items-center justify-between px-4">
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <span className="text-white font-semibold">GydeXP Internal</span>
        <div className="w-10" />
      </header>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-60 lg:fixed lg:inset-y-0 bg-emerald-800 border-r border-emerald-700">
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-emerald-700">
          <Link href="/internal" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
              <span className="text-emerald-800 font-bold text-sm">G</span>
            </div>
            <span className="text-white font-semibold">GydeXP Internal</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                      isActive
                        ? "bg-emerald-700 text-white"
                        : "text-emerald-100/80 hover:bg-emerald-700/50 hover:text-white",
                    )}
                  >
                    <item.icon size={18} />
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-emerald-700">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-emerald-700/50 transition-colors">
                <div className="w-8 h-8 rounded-full bg-emerald-700 flex items-center justify-center">
                  <span className="text-white font-medium text-sm">A</span>
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-medium text-white">Admin</p>
                  <p className="text-xs text-emerald-200/60">GydeXP</p>
                </div>
                <ChevronDown size={16} className="text-emerald-200/60" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Sign out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      {/* Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setMobileMenuOpen(false)}>
          <aside className="w-60 h-full bg-emerald-800" onClick={(e) => e.stopPropagation()}>
            <div className="h-16 flex items-center px-4 border-b border-emerald-700">
              <span className="text-white font-semibold">GydeXP Internal</span>
            </div>
            <nav className="py-4 px-3">
              <ul className="space-y-1">
                {navItems.map((item) => {
                  const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                          isActive
                            ? "bg-emerald-700 text-white"
                            : "text-emerald-100/80 hover:bg-emerald-700/50 hover:text-white",
                        )}
                      >
                        <item.icon size={18} />
                        {item.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </aside>
        </div>
      )}
    </>
  )
}
