import { InternalHeader } from "@/components/internal/header"
import { MetricCard } from "@/components/ui/metric-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { platformMetrics, systemHealth, hotels, recentPlatformActivity } from "@/lib/dummy-data"
import { Building2, Activity, Calendar, DollarSign, CheckCircle2, XCircle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function InternalDashboardPage() {
  const formatCurrency = (amount: number) => {
    return `₹${(amount / 100000).toFixed(1)}L`
  }

  return (
    <div className="min-h-screen">
      <InternalHeader title="PLATFORM DASHBOARD" />

      <div className="p-6 space-y-6">
        {/* Metric Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            title="Total Hotels"
            value={platformMetrics.totalHotels}
            icon={<Building2 size={20} className="text-muted-foreground" />}
          />
          <MetricCard
            title="Active (7 days)"
            value={platformMetrics.activeHotels}
            icon={<Activity size={20} className="text-muted-foreground" />}
          />
          <MetricCard
            title="Bookings (Month)"
            value={platformMetrics.monthlyBookings}
            icon={<Calendar size={20} className="text-muted-foreground" />}
          />
          <MetricCard
            title="Revenue (GMV)"
            value={formatCurrency(platformMetrics.gmv)}
            icon={<DollarSign size={20} className="text-muted-foreground" />}
          />
        </div>

        {/* System Health */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">SYSTEM HEALTH</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {Object.entries(systemHealth).map(([service, status]) => (
                <div
                  key={service}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm ${
                    status === "healthy" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                  }`}
                >
                  {status === "healthy" ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                  {service
                    .replace(/([A-Z])/g, " $1")
                    .trim()
                    .replace("L L M", "LLM")}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Hotel Performance */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold">HOTEL PERFORMANCE (This Month)</CardTitle>
            <Link href="/internal/hotels">
              <Button variant="link" className="text-emerald-600 p-0 h-auto">
                View All →
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b text-left text-sm text-muted-foreground">
                    <th className="pb-2 font-medium">Hotel</th>
                    <th className="pb-2 font-medium">Bookings</th>
                    <th className="pb-2 font-medium">Revenue</th>
                    <th className="pb-2 font-medium">Last Active</th>
                  </tr>
                </thead>
                <tbody>
                  {hotels
                    .filter((h) => h.status === "active")
                    .slice(0, 3)
                    .map((hotel) => (
                      <tr key={hotel.id} className="border-b last:border-0">
                        <td className="py-3 text-sm font-medium">{hotel.name}</td>
                        <td className="py-3 text-sm">{hotel.monthlyBookings}</td>
                        <td className="py-3 text-sm">{formatCurrency(hotel.revenue)}</td>
                        <td className="py-3 text-sm text-muted-foreground">{hotel.lastActive}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">RECENT ACTIVITY</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentPlatformActivity.map((activity, index) => (
                <div key={index} className="flex items-center gap-3 text-sm">
                  <span className="text-muted-foreground w-20">{activity.time}</span>
                  <span>{activity.text}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
