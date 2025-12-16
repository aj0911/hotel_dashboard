"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/ui/status-badge"
import { SourceBadge } from "@/components/ui/source-badge"
import { Phone, MessageCircle, X } from "lucide-react"
import { Separator } from "@/components/ui/separator"

interface BookingDetailModalProps {
  booking: any
  onClose: () => void
}

export function BookingDetailModal({ booking, onClose }: BookingDetailModalProps) {
  if (!booking) return null

  const formatCurrency = (amount: number) => `₹${amount.toLocaleString("en-IN")}`

  return (
    <Dialog open={!!booking} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>BOOKING {booking.id}</DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X size={18} />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Status Badges */}
          <div className="flex gap-2">
            <StatusBadge status={booking.status} />
            <SourceBadge source={booking.source} />
          </div>

          <Separator />

          {/* Guest Details */}
          <div>
            <h3 className="font-semibold mb-3">GUEST DETAILS</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name:</span>
                <span className="font-medium">{booking.guest}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Phone:</span>
                <div className="flex items-center gap-2">
                  <span className="font-medium">{booking.phone}</span>
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <Phone size={14} />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <MessageCircle size={14} />
                  </Button>
                </div>
              </div>
              {booking.email && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-medium">{booking.email}</span>
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Stay Details */}
          <div>
            <h3 className="font-semibold mb-3">STAY DETAILS</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Check-in:</span>
                <span className="font-medium">{booking.checkIn} (2:00 PM)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Check-out:</span>
                <span className="font-medium">{booking.checkOut} (11:00 AM)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Room Type:</span>
                <span className="font-medium">{booking.room}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Guests:</span>
                <span className="font-medium">
                  {booking.guests.adults} Adults
                  {booking.guests.children > 0 && `, ${booking.guests.children} Child`}
                </span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Payment Details */}
          <div>
            <h3 className="font-semibold mb-3">PAYMENT DETAILS</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Amount:</span>
                <span className="text-lg font-bold">{formatCurrency(booking.amount)}</span>
              </div>
              {booking.paymentStatus && (
                <>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Payment Status:</span>
                    <StatusBadge status={booking.paymentStatus} />
                  </div>
                  {booking.paymentId && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Payment ID:</span>
                      <span className="font-mono text-xs">{booking.paymentId}</span>
                    </div>
                  )}
                  {booking.paidOn && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Paid On:</span>
                      <span className="font-medium">{booking.paidOn}</span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {booking.specialRequests && (
            <>
              <Separator />
              <div>
                <h3 className="font-semibold mb-3">SPECIAL REQUESTS</h3>
                <p className="text-sm text-muted-foreground">{booking.specialRequests}</p>
              </div>
            </>
          )}

          <Separator />

          {/* Actions */}
          <div>
            <h3 className="font-semibold mb-3">ACTIONS</h3>
            <div className="flex flex-wrap gap-2">
              {booking.paymentStatus === "pending" && (
                <Button variant="outline" size="sm">
                  Resend Payment Link
                </Button>
              )}
              <Button variant="outline" size="sm">
                Send WhatsApp Message
              </Button>
              {booking.status !== "cancelled" && (
                <Button variant="destructive" size="sm">
                  Cancel Booking
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
