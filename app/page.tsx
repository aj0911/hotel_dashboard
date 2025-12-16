import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Settings } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-xl bg-primary mx-auto flex items-center justify-center mb-4">
            <span className="text-primary-foreground font-bold text-2xl">G</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground">GydeXP AI Studio</h1>
          <p className="text-muted-foreground mt-2">AI-Powered Hotel Reservation Platform</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Link href="/hotel">
            <Card className="hover:border-primary transition-colors cursor-pointer h-full">
              <CardHeader>
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mb-2">
                  <Building2 className="text-blue-700" size={20} />
                </div>
                <CardTitle>Hotel Admin Panel</CardTitle>
                <CardDescription>
                  Manage bookings, view calls, chats, leads, and billing for your hotel.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">Enter Hotel Admin</Button>
              </CardContent>
            </Card>
          </Link>

          <Link href="/internal">
            <Card className="hover:border-primary transition-colors cursor-pointer h-full">
              <CardHeader>
                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center mb-2">
                  <Settings className="text-emerald-700" size={20} />
                </div>
                <CardTitle>Internal Dashboard</CardTitle>
                <CardDescription>Platform management for GydeXP team - hotels, billing, and metrics.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full bg-transparent">
                  Enter Internal Dashboard
                </Button>
              </CardContent>
            </Card>
          </Link>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8">Frontend Prototype - December 2025</p>
      </div>
    </div>
  )
}
