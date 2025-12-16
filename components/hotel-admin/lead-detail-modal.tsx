"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StatusBadge } from "@/components/ui/status-badge"
import { SourceBadge } from "@/components/ui/source-badge"
import { X, Phone, MessageCircle, Plus, ExternalLink } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"

interface LeadDetailModalProps {
  lead: any
  onClose: () => void
}

const typeLabels: Record<string, { label: string; icon: string }> = {
  room: { label: "Room Inquiry", icon: "🏨" },
  corporate: { label: "Corporate", icon: "🏢" },
  event: { label: "Event", icon: "🎉" },
  group: { label: "Group", icon: "👥" },
}

export function LeadDetailModal({ lead, onClose }: LeadDetailModalProps) {
  if (!lead) return null

  const type = typeLabels[lead.type] || { label: lead.type, icon: "📋" }
  const formatCurrency = (amount: number) => `₹${amount.toLocaleString("en-IN")}`

  return (
    <Dialog open={!!lead} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>LEAD DETAILS</DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X size={18} />
            </Button>
          </div>
        </DialogHeader>

        <ScrollArea className="flex-1">
          <div className="space-y-6 pr-4">
            {/* Status Badges */}
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                {type.icon} {type.label}
              </span>
              <SourceBadge source={lead.source} />
              <StatusBadge status={lead.status} />
            </div>

            <Separator />

            {/* Contact Information */}
            <div>
              <h3 className="font-semibold mb-3">CONTACT INFORMATION</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Name:</span>
                  <span className="font-medium">{lead.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Phone:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{lead.phone}</span>
                    <Button variant="ghost" size="icon" className="h-6 w-6">
                      <Phone size={14} />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-6 w-6">
                      <MessageCircle size={14} />
                    </Button>
                  </div>
                </div>
                {lead.email && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Email:</span>
                    <span className="font-medium">{lead.email}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Created:</span>
                  <span className="font-medium">{lead.createdAt}</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Inquiry Details */}
            <div>
              <h3 className="font-semibold mb-3">INQUIRY DETAILS</h3>
              <div className="space-y-2 text-sm">
                {lead.expectedCheckIn && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Expected Check-in:</span>
                    <span className="font-medium">{lead.expectedCheckIn}</span>
                  </div>
                )}
                {lead.expectedCheckOut && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Expected Check-out:</span>
                    <span className="font-medium">{lead.expectedCheckOut}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Expected Rooms:</span>
                  <span className="font-medium">{lead.expectedRooms}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Expected Value:</span>
                  <span className="font-medium text-lg">{formatCurrency(lead.expectedValue)}</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Notes */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">NOTES</h3>
                <Button variant="ghost" size="sm">
                  <Plus size={14} className="mr-1" />
                  Add Note
                </Button>
              </div>
              <div className="space-y-3">
                {lead.notes?.map((note: any, index: number) => (
                  <div key={index} className="p-3 bg-muted/30 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">
                      {note.author === "AI" ? "🤖" : "👤"} {note.date} ({note.author})
                    </p>
                    <p className="text-sm">{note.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Update Status */}
            <div>
              <h3 className="font-semibold mb-3">UPDATE STATUS</h3>
              <Select defaultValue={lead.status}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="contacted">Contacted</SelectItem>
                  <SelectItem value="qualified">Qualified</SelectItem>
                  <SelectItem value="lost">Lost</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Separator />

            {/* Actions */}
            <div>
              <h3 className="font-semibold mb-3">ACTIONS</h3>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm">
                  <Phone size={14} className="mr-2" />
                  Call
                </Button>
                <Button variant="outline" size="sm">
                  <MessageCircle size={14} className="mr-2" />
                  WhatsApp
                </Button>
                <Button variant="outline" size="sm">
                  Schedule Follow-up
                </Button>
                <Button size="sm">
                  <ExternalLink size={14} className="mr-2" />
                  Convert to Booking
                </Button>
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
