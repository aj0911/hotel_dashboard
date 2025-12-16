import type React from "react"
import { InternalSidebar } from "@/components/internal/sidebar"

export default function InternalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <InternalSidebar />
      <main className="lg:pl-60 pt-16 lg:pt-0">{children}</main>
    </div>
  )
}
