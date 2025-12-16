"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { X, Phone, MessageCircle, CheckCircle2, Calendar, XCircle } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { SourceBadge } from "@/components/ui/source-badge"

interface FollowupDetailModalProps {
  followup: any
  onClose: () => void
}

export function FollowupDetailModal({ followup, onClose }: FollowupDetailModalProps) {
  if (!followup) return null

  const getPriorityLabel = (priority: string) => {
    const labels: Record<string, { label: string; className: string }> = {
      high: { label: "High", className: "bg-red-100 text-red-700" },
      medium: { label: "Medium", className: "bg-amber-100 text-amber-700" },
      low: { label: "Low", className: "bg-slate-100 text-slate-700" },
    }
    return labels[priority] || labels.low
  }

  const priorityConfig = getPriorityLabel(followup.priority)

  return (
    <Dialog open={!!followup} onOpenChange={onClose}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>FOLLOW-UP DETAILS</DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X size={18} />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Status Badge */}
          <div className="flex gap-2">
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                followup.status === "pending" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
              }`}
            >
              {followup.status === "pending" ? "PENDING - TODAY" : "COMPLETED"}
            </span>
          </div>

          <Separator />

          {/* Guest Information */}
          <div>
            <h3 className="font-semibold mb-3">GUEST INFORMATION</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name:</span>
                <span className="font-medium">{followup.name}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Phone:</span>
                <div className="flex items-center gap-2">
                  <span className="font-medium">{followup.phone}</span>
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <Phone size={14} />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <MessageCircle size={14} />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Follow-up Details */}
          <div>
            <h3 className="font-semibold mb-3">FOLLOW-UP DETAILS</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Scheduled:</span>
                <span className="font-medium">
                  {followup.scheduledDate} at {followup.scheduledTime}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Purpose:</span>
                <span className="font-medium">{followup.purpose}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Priority:</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityConfig.className}`}>
                  {priorityConfig.label}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Source:</span>
                <SourceBadge source={followup.source} />
              </div>
            </div>
          </div>

          <Separator />

          {/* Completion Notes */}
          {followup.status === "pending" && (
            <div>
              <Label htmlFor="completionNotes">COMPLETION NOTES</Label>
              <Textarea
                id="completionNotes"
                placeholder="Enter notes about the call outcome..."
                className="mt-2"
                rows={3}
              />
            </div>
          )}

          <Separator />

          {/* Actions */}
          <div>
            <h3 className="font-semibold mb-3">ACTIONS</h3>
            <div className="flex flex-wrap gap-2">
              {followup.status === "pending" ? (
                <>
                  <Button size="sm">
                    <CheckCircle2 size={14} className="mr-2" />
                    Mark as Complete
                  </Button>
                  <Button variant="outline" size="sm">
                    <Calendar size={14} className="mr-2" />
                    Reschedule
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-destructive hover:text-destructive bg-transparent"
                  >
                    <XCircle size={14} className="mr-2" />
                    Cancel
                  </Button>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">Completed at {(followup as any).completedAt || "N/A"}</p>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
