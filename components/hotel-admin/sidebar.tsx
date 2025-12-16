"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Calendar,
  Phone,
  MessageCircle,
  Users,
  ClipboardList,
  BookOpen,
  Upload,
  CreditCard,
  Settings,
  Menu,
  X,
  Bell,
  ChevronDown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useState } from "react"
import { hotelData } from "@/lib/dummy-data"

const navItems = [
  { href: "/hotel", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/hotel/bookings", icon: Calendar, label: "Bookings" },
  { href: "/hotel/voice-calls", icon: Phone, label: "Voice Calls" },
  { href: "/hotel/whatsapp", icon: MessageCircle, label: "WhatsApp Chats" },
  { href: "/hotel/leads", icon: Users, label: "Leads" },
  { href: "/hotel/followups", icon: ClipboardList, label: "Follow-ups" },
  { href: "/hotel/knowledge-base", icon: BookOpen, label: "Knowledge Base" },
  { href: "/hotel/import-export", icon: Upload, label: "Import/Export" },
  { href: "/hotel/billing", icon: CreditCard, label: "Billing" },
  { href: "/hotel/settings", icon: Settings, label: "Settings" },
]

export function HotelAdminSidebar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-sidebar border-b border-sidebar-border z-50 flex items-center justify-between px-4">
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-sidebar-foreground">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <span className="text-sidebar-foreground font-semibold">{hotelData.name}</span>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-sidebar-foreground">
            <Bell size={20} />
          </Button>
        </div>
      </header>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-60 lg:fixed lg:inset-y-0 bg-sidebar border-r border-sidebar-border">
        {/* Logo & Hotel Name */}
        <div className="h-16 flex items-center px-4 border-b border-sidebar-border">
          <Link href="/hotel" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center">
              <span className="text-sidebar-primary-foreground font-bold text-sm">G</span>
            </div>
            <span className="text-sidebar-foreground font-semibold">{hotelData.name}</span>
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
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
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
        <div className="p-4 border-t border-sidebar-border">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-sidebar-accent/50 transition-colors">
                <div className="w-8 h-8 rounded-full bg-sidebar-accent flex items-center justify-center">
                  <span className="text-sidebar-accent-foreground font-medium text-sm">R</span>
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-medium text-sidebar-foreground">Rahul</p>
                  <p className="text-xs text-sidebar-foreground/60">Admin</p>
                </div>
                <ChevronDown size={16} className="text-sidebar-foreground/60" />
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
          <aside className="w-60 h-full bg-sidebar" onClick={(e) => e.stopPropagation()}>
            <div className="h-16 flex items-center px-4 border-b border-sidebar-border">
              <span className="text-sidebar-foreground font-semibold">{hotelData.name}</span>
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
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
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
