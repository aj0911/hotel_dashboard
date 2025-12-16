"use client"

import { useState } from "react"
import { HotelAdminHeader } from "@/components/hotel-admin/header"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { voiceCalls } from "@/lib/dummy-data"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { VoiceCallDetailModal } from "@/components/hotel-admin/voice-call-detail-modal"

const intentLabels: Record<string, { label: string; icon: string }> = {
  booking: { label: "Booking", icon: "🏨" },
  inquiry: { label: "Inquiry", icon: "❓" },
  pricing: { label: "Pricing", icon: "💰" },
}

const sentimentLabels: Record<string, { label: string; icon: string }> = {
  positive: { label: "Positive", icon: "😊" },
  neutral: { label: "Neutral", icon: "😐" },
  negative: { label: "Negative", icon: "😞" },
}

const outcomeLabels: Record<string, { label: string; icon: string; className: string }> = {
  booked: { label: "Booked", icon: "✓", className: "bg-emerald-100 text-emerald-700" },
  lead: { label: "Lead", icon: "📋", className: "bg-blue-100 text-blue-700" },
  info: { label: "Info Given", icon: "ℹ️", className: "bg-slate-100 text-slate-700" },
  missed: { label: "Missed", icon: "✕", className: "bg-red-100 text-red-700" },
}

export default function VoiceCallsPage() {
  const [selectedCall, setSelectedCall] = useState<any>(null)

  return (
    <div className="min-h-screen">
      <HotelAdminHeader title="VOICE CALLS" />

      <div className="p-6 space-y-4">
        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-wrap gap-2">
              <Select defaultValue="all">
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Date Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Intent" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Intents</SelectItem>
                  <SelectItem value="booking">Booking</SelectItem>
                  <SelectItem value="inquiry">Inquiry</SelectItem>
                  <SelectItem value="pricing">Pricing</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Sentiment" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="positive">Positive</SelectItem>
                  <SelectItem value="neutral">Neutral</SelectItem>
                  <SelectItem value="negative">Negative</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Outcome" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="booked">Booked</SelectItem>
                  <SelectItem value="lead">Lead</SelectItem>
                  <SelectItem value="info">Info Given</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Calls Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b text-left text-sm text-muted-foreground bg-muted/30">
                    <th className="p-3 font-medium">Phone</th>
                    <th className="p-3 font-medium">Time</th>
                    <th className="p-3 font-medium">Duration</th>
                    <th className="p-3 font-medium">Intent</th>
                    <th className="p-3 font-medium">Sentiment</th>
                    <th className="p-3 font-medium">Outcome</th>
                  </tr>
                </thead>
                <tbody>
                  {voiceCalls.map((call) => {
                    const intent = intentLabels[call.intent] || { label: call.intent, icon: "📞" }
                    const sentiment = sentimentLabels[call.sentiment] || { label: call.sentiment, icon: "😐" }
                    const outcome = outcomeLabels[call.outcome] || outcomeLabels.info

                    return (
                      <tr
                        key={call.id}
                        className="border-b last:border-0 hover:bg-muted/30 cursor-pointer"
                        onClick={() => setSelectedCall(call)}
                      >
                        <td className="p-3 text-sm font-medium">{call.phone}</td>
                        <td className="p-3 text-sm text-muted-foreground">{call.time}</td>
                        <td className="p-3 text-sm">{call.duration}</td>
                        <td className="p-3 text-sm">
                          <span className="inline-flex items-center gap-1">
                            <span>{intent.icon}</span>
                            {intent.label}
                          </span>
                        </td>
                        <td className="p-3 text-sm">
                          <span className="inline-flex items-center gap-1">
                            <span>{sentiment.icon}</span>
                            {sentiment.label}
                          </span>
                        </td>
                        <td className="p-3">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${outcome.className}`}
                          >
                            {outcome.icon} {outcome.label}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between p-4 border-t">
              <p className="text-sm text-muted-foreground">Showing 1-3 of 89 calls</p>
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
                  9
                </Button>
                <Button variant="outline" size="sm">
                  <ChevronRight size={16} />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <VoiceCallDetailModal call={selectedCall} onClose={() => setSelectedCall(null)} />
    </div>
  )
}
