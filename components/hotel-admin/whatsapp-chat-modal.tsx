"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, Phone, ExternalLink, Send } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { StatusBadge } from "@/components/ui/status-badge"
import Link from "next/link"

interface WhatsAppChatModalProps {
  chat: any
  onClose: () => void
}

export function WhatsAppChatModal({ chat, onClose }: WhatsAppChatModalProps) {
  if (!chat) return null

  return (
    <Dialog open={!!chat} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>WHATSAPP CONVERSATION</DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X size={18} />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Header Info */}
          <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
            <div>
              <p className="font-medium">{chat.name || "Unknown Guest"}</p>
              <p className="text-sm text-muted-foreground">{chat.phone}</p>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={chat.status} />
              <Button variant="ghost" size="icon">
                <Phone size={16} />
              </Button>
            </div>
          </div>
        </div>

        <Separator />

        {/* Chat Messages */}
        <ScrollArea className="flex-1 h-80">
          <div className="space-y-3 p-2">
            {chat.conversation?.map((message: any, index: number) => (
              <div key={index} className={`flex ${message.role === "ai" ? "justify-start" : "justify-end"}`}>
                <div
                  className={`max-w-[80%] p-3 rounded-lg text-sm ${
                    message.role === "ai" ? "bg-primary/10 rounded-tl-none" : "bg-emerald-100 rounded-tr-none"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{message.text}</p>
                  <p className="text-xs text-muted-foreground mt-1">{message.time}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <Separator />

        {/* Quick Reply */}
        <div className="flex gap-2">
          <Input placeholder="Type a message..." className="flex-1" />
          <Button size="icon">
            <Send size={16} />
          </Button>
        </div>

        {chat.bookingId && (
          <>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Linked Booking: {chat.bookingId}</span>
              <Link href={`/hotel/bookings`}>
                <Button variant="outline" size="sm">
                  View Booking
                  <ExternalLink size={14} className="ml-2" />
                </Button>
              </Link>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
