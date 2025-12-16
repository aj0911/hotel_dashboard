import type React from "react"
import { HotelAdminSidebar } from "@/components/hotel-admin/sidebar"

export default function HotelAdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <HotelAdminSidebar />
      <main className="lg:pl-60 pt-16 lg:pt-0">{children}</main>
    </div>
  )
}
