"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { X } from "lucide-react"
import { Separator } from "@/components/ui/separator"

interface AddBookingModalProps {
  open: boolean
  onClose: () => void
}

export function AddBookingModal({ open, onClose }: AddBookingModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>ADD NEW BOOKING</DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X size={18} />
            </Button>
          </div>
        </DialogHeader>

        <form className="space-y-6">
          {/* Guest Details */}
          <div>
            <h3 className="font-semibold mb-4">GUEST DETAILS</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="guestName">
                  Guest Name <span className="text-destructive">*</span>
                </Label>
                <Input id="guestName" placeholder="Rajesh Kumar" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">
                  Phone Number <span className="text-destructive">*</span>
                </Label>
                <Input id="phone" placeholder="+91 98765 43210" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="email">Email (optional)</Label>
                <Input id="email" type="email" placeholder="rajesh@email.com" />
              </div>
            </div>
          </div>

          <Separator />

          {/* Stay Details */}
          <div>
            <h3 className="font-semibold mb-4">STAY DETAILS</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="checkIn">
                  Check-in Date <span className="text-destructive">*</span>
                </Label>
                <Input id="checkIn" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="checkOut">
                  Check-out Date <span className="text-destructive">*</span>
                </Label>
                <Input id="checkOut" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="roomType">
                  Room Type <span className="text-destructive">*</span>
                </Label>
                <Select>
                  <SelectTrigger id="roomType">
                    <SelectValue placeholder="Select room type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="deluxe">Deluxe Room</SelectItem>
                    <SelectItem value="suite">Suite</SelectItem>
                    <SelectItem value="family">Family Room</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="adults">
                    Adults <span className="text-destructive">*</span>
                  </Label>
                  <Select defaultValue="2">
                    <SelectTrigger id="adults">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5].map((num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="children">Children</Label>
                  <Select defaultValue="0">
                    <SelectTrigger id="children">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[0, 1, 2, 3, 4].map((num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Payment Details */}
          <div>
            <h3 className="font-semibold mb-4">PAYMENT DETAILS</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="amount">
                  Total Amount <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                  <Input id="amount" type="number" placeholder="8,400" className="pl-8" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="paymentStatus">
                  Payment Status <span className="text-destructive">*</span>
                </Label>
                <Select defaultValue="pending">
                  <SelectTrigger id="paymentStatus">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="partial">Partial</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="source">
                  Booking Source <span className="text-destructive">*</span>
                </Label>
                <Select defaultValue="walkin">
                  <SelectTrigger id="source">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="walkin">Walk-in</SelectItem>
                    <SelectItem value="voice">Phone</SelectItem>
                    <SelectItem value="whatsapp">WhatsApp</SelectItem>
                    <SelectItem value="ota">OTA</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <Separator />

          {/* Special Requests */}
          <div>
            <Label htmlFor="requests">Special Requests (Optional)</Label>
            <Textarea id="requests" placeholder="Early check-in requested." className="mt-2" rows={3} />
          </div>

          {/* Submit */}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Save Booking</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
