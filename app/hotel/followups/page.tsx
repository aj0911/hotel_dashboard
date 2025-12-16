"use client"

import { useState } from "react"
import { HotelAdminHeader } from "@/components/hotel-admin/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { followups } from "@/lib/dummy-data"
import { CheckCircle2 } from "lucide-react"
import { FollowupDetailModal } from "@/components/hotel-admin/followup-detail-modal"
import { SourceBadge } from "@/components/ui/source-badge"

export default function FollowupsPage() {
  const [selectedFollowup, setSelectedFollowup] = useState<any>(null)

  const todaysPending = followups.filter((f) => f.status === "pending" && f.scheduledDate === "December 15, 2025")
  const upcoming = followups.filter((f) => f.status === "pending" && f.scheduledDate !== "December 15, 2025")
  const completedToday = followups.filter((f) => f.status === "completed" && f.scheduledDate === "December 15, 2025")

  const getPriorityColor = (priority: string, status: string) => {
    if (status === "completed") return "bg-emerald-500"
    if (priority === "high") return "bg-red-500"
    if (priority === "medium") return "bg-amber-500"
    return "bg-slate-300"
  }

  return (
    <div className="min-h-screen">
      <HotelAdminHeader title="FOLLOW-UPS" />

      <div className="p-6 space-y-6">
        {/* Today's Pending */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">TODAY'S PENDING ({todaysPending.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {todaysPending.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">No pending follow-ups for today</p>
            ) : (
              todaysPending.map((followup) => (
                <div
                  key={followup.id}
                  className="flex items-start gap-3 p-4 border rounded-lg hover:bg-muted/30 cursor-pointer"
                  onClick={() => setSelectedFollowup(followup)}
                >
                  <div
                    className={`w-2 h-2 rounded-full mt-2 ${getPriorityColor(followup.priority, followup.status)}`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium">{followup.name}</span>
                      <span className="text-sm text-muted-foreground">{followup.phone}</span>
                      <span className="text-sm text-muted-foreground">{followup.scheduledTime}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">Purpose: {followup.purpose}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <SourceBadge source={followup.source as any} />
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation()
                    }}
                  >
                    <CheckCircle2 size={14} className="mr-1" />
                    Complete
                  </Button>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Upcoming */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">UPCOMING ({upcoming.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcoming.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">No upcoming follow-ups</p>
            ) : (
              upcoming.map((followup) => (
                <div
                  key={followup.id}
                  className="flex items-start gap-3 p-4 border rounded-lg hover:bg-muted/30 cursor-pointer"
                  onClick={() => setSelectedFollowup(followup)}
                >
                  <div className={`w-2 h-2 rounded-full mt-2 bg-slate-300`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium">{followup.name}</span>
                      <span className="text-sm text-muted-foreground">{followup.phone}</span>
                      <span className="text-sm text-muted-foreground">
                        {followup.scheduledDate.replace("December ", "Dec ")} {followup.scheduledTime}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">Purpose: {followup.purpose}</p>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Completed Today */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">COMPLETED TODAY ({completedToday.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {completedToday.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">No completed follow-ups today</p>
            ) : (
              completedToday.map((followup) => (
                <div key={followup.id} className="flex items-center gap-3 p-4 border rounded-lg opacity-70">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{followup.name}</span>
                      <span className="text-sm text-muted-foreground">{followup.phone}</span>
                      <span className="text-sm text-muted-foreground">{followup.scheduledTime}</span>
                    </div>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-muted capitalize">
                    {(followup as any).outcome || "Done"}
                  </span>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <FollowupDetailModal followup={selectedFollowup} onClose={() => setSelectedFollowup(null)} />
    </div>
  )
}
