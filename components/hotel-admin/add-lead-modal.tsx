"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { X } from "lucide-react"
import { Separator } from "@/components/ui/separator"

interface AddLeadModalProps {
  open: boolean
  onClose: () => void
}

export function AddLeadModal({ open, onClose }: AddLeadModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>ADD NEW LEAD</DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X size={18} />
            </Button>
          </div>
        </DialogHeader>

        <form className="space-y-6">
          {/* Contact Details */}
          <div>
            <h3 className="font-semibold mb-4">CONTACT DETAILS</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="leadName">Name</Label>
                <Input id="leadName" placeholder="Guest name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="leadPhone">
                  Phone Number <span className="text-destructive">*</span>
                </Label>
                <Input id="leadPhone" placeholder="+91" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="leadEmail">Email</Label>
                <Input id="leadEmail" type="email" placeholder="email@example.com" />
              </div>
            </div>
          </div>

          <Separator />

          {/* Inquiry Details */}
          <div>
            <h3 className="font-semibold mb-4">INQUIRY DETAILS</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="inquiryType">
                  Inquiry Type <span className="text-destructive">*</span>
                </Label>
                <Select>
                  <SelectTrigger id="inquiryType">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="room">Room Booking</SelectItem>
                    <SelectItem value="corporate">Corporate</SelectItem>
                    <SelectItem value="event">Event</SelectItem>
                    <SelectItem value="group">Group Booking</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="expectedCheckIn">Expected Check-in</Label>
                <Input id="expectedCheckIn" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="expectedCheckOut">Expected Check-out</Label>
                <Input id="expectedCheckOut" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="expectedRooms">Expected Rooms</Label>
                <Input id="expectedRooms" type="number" defaultValue="1" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="expectedValue">Expected Value</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                  <Input id="expectedValue" type="number" placeholder="10,000" className="pl-8" />
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Notes */}
          <div>
            <Label htmlFor="leadNotes">Notes</Label>
            <Textarea id="leadNotes" placeholder="Additional details about the inquiry..." className="mt-2" rows={3} />
          </div>

          {/* Submit */}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Save Lead</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
