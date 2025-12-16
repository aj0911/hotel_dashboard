"use client"

import { useState } from "react"
import { HotelAdminHeader } from "@/components/hotel-admin/header"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StatusBadge } from "@/components/ui/status-badge"
import { SourceBadge } from "@/components/ui/source-badge"
import { recentBookings } from "@/lib/dummy-data"
import { Search, Plus, Download, MoreVertical, ChevronLeft, ChevronRight } from "lucide-react"
import { BookingDetailModal } from "@/components/hotel-admin/booking-detail-modal"
import { AddBookingModal } from "@/components/hotel-admin/add-booking-modal"
import { Checkbox } from "@/components/ui/checkbox"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function BookingsPage() {
  const [selectedBooking, setSelectedBooking] = useState<any>(null)
  const [addBookingOpen, setAddBookingOpen] = useState(false)
  const [selectedBookings, setSelectedBookings] = useState<string[]>([])

  const allBookings = [
    ...recentBookings,
    {
      id: "#1230",
      guest: "Vikram Mehta",
      phone: "+91 54321 09876",
      checkIn: "Dec 20, 2025",
      checkOut: "Dec 22, 2025",
      room: "Deluxe Room",
      guests: { adults: 2, children: 0 },
      amount: 8400,
      source: "voice",
      status: "confirmed",
    },
    {
      id: "#1229",
      guest: "Anjali Desai",
      phone: "+91 43210 98765",
      checkIn: "Dec 19, 2025",
      checkOut: "Dec 21, 2025",
      room: "Suite",
      guests: { adults: 2, children: 1 },
      amount: 13440,
      source: "whatsapp",
      status: "confirmed",
    },
  ]

  const formatCurrency = (amount: number) => `₹${amount.toLocaleString("en-IN")}`

  const toggleBookingSelection = (id: string) => {
    setSelectedBookings((prev) => (prev.includes(id) ? prev.filter((bookingId) => bookingId !== id) : [...prev, id]))
  }

  const toggleAllBookings = () => {
    if (selectedBookings.length === allBookings.length) {
      setSelectedBookings([])
    } else {
      setSelectedBookings(allBookings.map((b) => b.id))
    }
  }

  return (
    <div className="min-h-screen">
      <HotelAdminHeader
        title="BOOKINGS"
        action={
          <Button onClick={() => setAddBookingOpen(true)}>
            <Plus size={16} className="mr-2" />
            Add Booking
          </Button>
        }
      />

      <div className="p-6 space-y-4">
        {/* Search and Filters */}
        <Card>
          <CardContent className="p-4 space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search by name, phone, booking ID..." className="pl-10" />
              </div>
            </div>
            <div className="flex flex-wrap gap-2 items-center justify-between">
              <div className="flex gap-2">
                <Select defaultValue="all">
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Room Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Rooms</SelectItem>
                    <SelectItem value="deluxe">Deluxe</SelectItem>
                    <SelectItem value="suite">Suite</SelectItem>
                    <SelectItem value="family">Family</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Source" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Sources</SelectItem>
                    <SelectItem value="voice">Voice</SelectItem>
                    <SelectItem value="whatsapp">WhatsApp</SelectItem>
                    <SelectItem value="walkin">Walk-in</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button variant="outline" size="sm">
                <Download size={16} className="mr-2" />
                Export CSV
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Bookings Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b text-left text-sm text-muted-foreground bg-muted/30">
                    <th className="p-3 font-medium">
                      <Checkbox
                        checked={selectedBookings.length === allBookings.length}
                        onCheckedChange={toggleAllBookings}
                      />
                    </th>
                    <th className="p-3 font-medium">ID</th>
                    <th className="p-3 font-medium">Guest</th>
                    <th className="p-3 font-medium">Phone</th>
                    <th className="p-3 font-medium">Check-in</th>
                    <th className="p-3 font-medium">Check-out</th>
                    <th className="p-3 font-medium">Room</th>
                    <th className="p-3 font-medium">Guests</th>
                    <th className="p-3 font-medium">Amount</th>
                    <th className="p-3 font-medium">Source</th>
                    <th className="p-3 font-medium">Status</th>
                    <th className="p-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {allBookings.map((booking) => (
                    <tr
                      key={booking.id}
                      className="border-b last:border-0 hover:bg-muted/30 cursor-pointer"
                      onClick={() => setSelectedBooking(booking)}
                    >
                      <td className="p-3" onClick={(e) => e.stopPropagation()}>
                        <Checkbox
                          checked={selectedBookings.includes(booking.id)}
                          onCheckedChange={() => toggleBookingSelection(booking.id)}
                        />
                      </td>
                      <td className="p-3 text-sm font-medium">{booking.id}</td>
                      <td className="p-3 text-sm">{booking.guest}</td>
                      <td className="p-3 text-sm text-muted-foreground">{booking.phone}</td>
                      <td className="p-3 text-sm">{booking.checkIn}</td>
                      <td className="p-3 text-sm">{booking.checkOut}</td>
                      <td className="p-3 text-sm">{booking.room}</td>
                      <td className="p-3 text-sm">
                        {booking.guests.adults}A{booking.guests.children > 0 && `, ${booking.guests.children}C`}
                      </td>
                      <td className="p-3 text-sm font-medium">{formatCurrency(booking.amount)}</td>
                      <td className="p-3">
                        <SourceBadge source={booking.source as any} />
                      </td>
                      <td className="p-3">
                        <StatusBadge status={booking.status as any} />
                      </td>
                      <td className="p-3" onClick={(e) => e.stopPropagation()}>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical size={16} />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setSelectedBooking(booking)}>View</DropdownMenuItem>
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem>Resend Payment</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Cancel</DropdownMenuItem>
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
              <p className="text-sm text-muted-foreground">Showing 1-6 of 156 bookings</p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>
                  <ChevronLeft size={16} />
                </Button>
                <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
                  1
                </Button>
                <Button variant="outline" size="sm">
                  2
                </Button>
                <Button variant="outline" size="sm">
                  3
                </Button>
                <span className="text-sm text-muted-foreground">...</span>
                <Button variant="outline" size="sm">
                  16
                </Button>
                <Button variant="outline" size="sm">
                  <ChevronRight size={16} />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Modals */}
      <BookingDetailModal booking={selectedBooking} onClose={() => setSelectedBooking(null)} />
      <AddBookingModal open={addBookingOpen} onClose={() => setAddBookingOpen(false)} />
    </div>
  )
}
