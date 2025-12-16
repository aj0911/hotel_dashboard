"use client"
import { InternalHeader } from "@/components/internal/header"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StatusBadge } from "@/components/ui/status-badge"
import { hotels } from "@/lib/dummy-data"
import { Search, Plus, MoreVertical, ChevronLeft, ChevronRight } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"

export default function HotelsListPage() {
  const formatCurrency = (amount: number) => {
    if (amount === 0) return "-"
    return `₹${(amount / 100000).toFixed(1)}L`
  }

  return (
    <div className="min-h-screen">
      <InternalHeader
        title="HOTELS"
        action={
          <Link href="/internal/hotels/onboard">
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus size={16} className="mr-2" />
              Onboard Hotel
            </Button>
          </Link>
        }
      />

      <div className="p-6 space-y-4">
        {/* Search and Filters */}
        <Card>
          <CardContent className="p-4 space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search hotels..." className="pl-10" />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                  <SelectItem value="onboarding">Onboarding</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="City" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cities</SelectItem>
                  <SelectItem value="mumbai">Mumbai</SelectItem>
                  <SelectItem value="delhi">Delhi</SelectItem>
                  <SelectItem value="goa">Goa</SelectItem>
                  <SelectItem value="chennai">Chennai</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Hotels Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b text-left text-sm text-muted-foreground bg-muted/30">
                    <th className="p-3 font-medium">Hotel</th>
                    <th className="p-3 font-medium">Location</th>
                    <th className="p-3 font-medium">Status</th>
                    <th className="p-3 font-medium">Voice</th>
                    <th className="p-3 font-medium">WhatsApp</th>
                    <th className="p-3 font-medium">Bookings (mo)</th>
                    <th className="p-3 font-medium">Revenue</th>
                    <th className="p-3 font-medium">Last Active</th>
                    <th className="p-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {hotels.map((hotel) => (
                    <tr key={hotel.id} className="border-b last:border-0 hover:bg-muted/30">
                      <td className="p-3 text-sm font-medium">
                        <Link href={`/internal/hotels/${hotel.id}`} className="hover:text-emerald-600">
                          {hotel.name}
                        </Link>
                      </td>
                      <td className="p-3 text-sm">{hotel.location}</td>
                      <td className="p-3">
                        <StatusBadge status={hotel.status as any} />
                      </td>
                      <td className="p-3 text-sm font-mono text-xs">{hotel.voiceNumber}</td>
                      <td className="p-3 text-sm font-mono text-xs">{hotel.whatsappNumber}</td>
                      <td className="p-3 text-sm">{hotel.monthlyBookings || "-"}</td>
                      <td className="p-3 text-sm font-medium">{formatCurrency(hotel.revenue)}</td>
                      <td className="p-3 text-sm text-muted-foreground">{hotel.lastActive}</td>
                      <td className="p-3">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical size={16} />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link href={`/internal/hotels/${hotel.id}`}>View</Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem>
                              {hotel.status === "paused" ? "Resume" : "Pause"} Services
                            </DropdownMenuItem>
                            <DropdownMenuItem>Access Admin Panel</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between p-4 border-t">
              <p className="text-sm text-muted-foreground">Showing 1-4 of 12 hotels</p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>
                  <ChevronLeft size={16} />
                </Button>
                <Button variant="outline" size="sm" className="bg-emerald-600 text-white border-emerald-600">
                  1
                </Button>
                <Button variant="outline" size="sm">
                  2
                </Button>
                <Button variant="outline" size="sm">
                  <ChevronRight size={16} />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
