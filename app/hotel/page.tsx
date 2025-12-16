import { HotelAdminHeader } from "@/components/hotel-admin/header"
import { MetricCard } from "@/components/ui/metric-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { dashboardMetrics, recentBookings, recentConversations, bookingTrend } from "@/lib/dummy-data"
import { StatusBadge } from "@/components/ui/status-badge"
import { SourceBadge } from "@/components/ui/source-badge"
import { Calendar, CreditCard, TrendingUp, DollarSign, Building2, HelpCircle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const intentIcons = {
  booking: Building2,
  inquiry: HelpCircle,
  pricing: DollarSign,
}

export default function HotelDashboardPage() {
  const formatCurrency = (amount: number) => {
    return `₹${(amount / 1000).toFixed(1)}L`
  }

  return (
    <div className="min-h-screen">
      <HotelAdminHeader
        title="DASHBOARD"
        subtitle={new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
      />

      <div className="p-6 space-y-6">
        {/* Metric Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            title="Today's Bookings"
            value={dashboardMetrics.todaysBookings}
            change={dashboardMetrics.todaysBookingsChange}
            icon={<Calendar size={20} className="text-muted-foreground" />}
          />
          <MetricCard
            title="Pending Payments"
            value={dashboardMetrics.pendingPayments}
            change={dashboardMetrics.pendingPaymentsChange}
            changeLabel=" bookings"
            icon={<CreditCard size={20} className="text-muted-foreground" />}
          />
          <MetricCard
            title="This Week"
            value={dashboardMetrics.thisWeekBookings}
            change={dashboardMetrics.thisWeekChange}
            icon={<TrendingUp size={20} className="text-muted-foreground" />}
          />
          <MetricCard
            title="Revenue (Month)"
            value={formatCurrency(dashboardMetrics.monthlyRevenue)}
            change={dashboardMetrics.monthlyRevenueChange}
            icon={<DollarSign size={20} className="text-muted-foreground" />}
          />
        </div>

        {/* Booking Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">BOOKING TREND (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-end justify-between gap-4">
              {bookingTrend.map((day, index) => {
                const maxBookings = Math.max(...bookingTrend.map((d) => d.bookings))
                const height = (day.bookings / maxBookings) * 100
                return (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full bg-primary/20 rounded-t-lg relative"
                      style={{ height: `${height}%`, minHeight: "20px" }}
                    >
                      <div className="absolute -top-6 left-0 right-0 text-center text-xs font-medium">
                        {day.bookings}
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground">{day.date}</div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent Bookings */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold">RECENT BOOKINGS</CardTitle>
            <Link href="/hotel/bookings">
              <Button variant="link" className="text-primary p-0 h-auto">
                View All →
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b text-left text-sm text-muted-foreground">
                    <th className="pb-2 font-medium">ID</th>
                    <th className="pb-2 font-medium">Guest</th>
                    <th className="pb-2 font-medium">Check-in</th>
                    <th className="pb-2 font-medium">Room</th>
                    <th className="pb-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.slice(0, 3).map((booking) => (
                    <tr key={booking.id} className="border-b last:border-0">
                      <td className="py-3 text-sm font-medium">{booking.id}</td>
                      <td className="py-3 text-sm">{booking.guest}</td>
                      <td className="py-3 text-sm">{booking.checkIn}</td>
                      <td className="py-3 text-sm">{booking.room}</td>
                      <td className="py-3">
                        <StatusBadge status={booking.status as any} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Recent Conversations */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold">RECENT CONVERSATIONS</CardTitle>
            <Link href="/hotel/voice-calls">
              <Button variant="link" className="text-primary p-0 h-auto">
                View All →
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b text-left text-sm text-muted-foreground">
                    <th className="pb-2 font-medium">Phone</th>
                    <th className="pb-2 font-medium">Type</th>
                    <th className="pb-2 font-medium">Time</th>
                    <th className="pb-2 font-medium">Intent</th>
                  </tr>
                </thead>
                <tbody>
                  {recentConversations.map((conv, index) => {
                    const IntentIcon = intentIcons[conv.intent as keyof typeof intentIcons] || HelpCircle
                    return (
                      <tr key={index} className="border-b last:border-0">
                        <td className="py-3 text-sm">{conv.phone}</td>
                        <td className="py-3">
                          <SourceBadge source={conv.type as any} />
                        </td>
                        <td className="py-3 text-sm">{conv.time}</td>
                        <td className="py-3">
                          <div className="flex items-center gap-2">
                            <IntentIcon size={16} className="text-muted-foreground" />
                            <span className="text-sm capitalize">{conv.intent}</span>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
