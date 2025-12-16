"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { X, Phone, MessageCircle, ExternalLink } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import Link from "next/link"

interface VoiceCallDetailModalProps {
  call: any
  onClose: () => void
}

export function VoiceCallDetailModal({ call, onClose }: VoiceCallDetailModalProps) {
  if (!call) return null

  const outcomeLabels: Record<string, { label: string; className: string }> = {
    booked: { label: "Booked", className: "bg-emerald-100 text-emerald-700" },
    lead: { label: "Lead Captured", className: "bg-blue-100 text-blue-700" },
    info: { label: "Info Provided", className: "bg-slate-100 text-slate-700" },
  }

  const outcome = outcomeLabels[call.outcome] || outcomeLabels.info

  return (
    <Dialog open={!!call} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>VOICE CALL DETAILS</DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X size={18} />
            </Button>
          </div>
        </DialogHeader>

        <ScrollArea className="flex-1">
          <div className="space-y-6 pr-4">
            {/* Status Badges */}
            <div className="flex flex-wrap gap-2">
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${outcome.className}`}>
                {outcome.label}
              </span>
              <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                {call.duration}
              </span>
            </div>

            <Separator />

            {/* Call Info */}
            <div>
              <h3 className="font-semibold mb-3">CALL INFORMATION</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Phone:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{call.phone}</span>
                    <Button variant="ghost" size="icon" className="h-6 w-6">
                      <Phone size={14} />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-6 w-6">
                      <MessageCircle size={14} />
                    </Button>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date:</span>
                  <span className="font-medium">{call.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time:</span>
                  <span className="font-medium">{call.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration:</span>
                  <span className="font-medium">{call.duration}</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* AI Summary */}
            <div>
              <h3 className="font-semibold mb-3">AI SUMMARY</h3>
              <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">{call.summary}</p>
            </div>

            <Separator />

            {/* Transcript */}
            <div>
              <h3 className="font-semibold mb-3">TRANSCRIPT</h3>
              <div className="space-y-3">
                {call.transcript?.map((message: any, index: number) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg text-sm ${
                      message.role === "ai" ? "bg-primary/10 ml-0 mr-8" : "bg-muted ml-8 mr-0"
                    }`}
                  >
                    <p className="font-medium text-xs mb-1 text-muted-foreground">
                      {message.role === "ai" ? "AI Agent" : "Guest"}
                    </p>
                    <p>{message.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {call.bookingId && (
              <>
                <Separator />
                <div>
                  <h3 className="font-semibold mb-3">LINKED BOOKING</h3>
                  <Link href={`/hotel/bookings`}>
                    <Button variant="outline" size="sm">
                      View Booking {call.bookingId}
                      <ExternalLink size={14} className="ml-2" />
                    </Button>
                  </Link>
                </div>
              </>
            )}

            <Separator />

            {/* Actions */}
            <div>
              <h3 className="font-semibold mb-3">ACTIONS</h3>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm">
                  <Phone size={14} className="mr-2" />
                  Call Back
                </Button>
                <Button variant="outline" size="sm">
                  <MessageCircle size={14} className="mr-2" />
                  Send WhatsApp
                </Button>
                <Button variant="outline" size="sm">
                  Create Follow-up
                </Button>
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
