import { cn } from "@/lib/utils"

type StatusType =
  | "confirmed"
  | "pending"
  | "cancelled"
  | "completed"
  | "paid"
  | "overdue"
  | "active"
  | "paused"
  | "onboarding"
  | "new"
  | "contacted"
  | "qualified"
  | "lost"
  | "resolved"
  | "open"

const statusConfig: Record<StatusType, { label: string; className: string; icon: string }> = {
  confirmed: { label: "Confirmed", className: "bg-emerald-100 text-emerald-700", icon: "✓" },
  pending: { label: "Pending", className: "bg-amber-100 text-amber-700", icon: "⏳" },
  cancelled: { label: "Cancelled", className: "bg-red-100 text-red-700", icon: "✕" },
  completed: { label: "Completed", className: "bg-emerald-100 text-emerald-700", icon: "✓" },
  paid: { label: "Paid", className: "bg-emerald-100 text-emerald-700", icon: "✓" },
  overdue: { label: "Overdue", className: "bg-red-100 text-red-700", icon: "!" },
  active: { label: "Active", className: "bg-emerald-100 text-emerald-700", icon: "✓" },
  paused: { label: "Paused", className: "bg-slate-100 text-slate-700", icon: "⏸" },
  onboarding: { label: "Onboarding", className: "bg-blue-100 text-blue-700", icon: "🔧" },
  new: { label: "New", className: "bg-blue-100 text-blue-700", icon: "✦" },
  contacted: { label: "Contacted", className: "bg-amber-100 text-amber-700", icon: "📞" },
  qualified: { label: "Qualified", className: "bg-emerald-100 text-emerald-700", icon: "✓" },
  lost: { label: "Lost", className: "bg-slate-100 text-slate-700", icon: "✕" },
  resolved: { label: "Resolved", className: "bg-emerald-100 text-emerald-700", icon: "✓" },
  open: { label: "Open", className: "bg-blue-100 text-blue-700", icon: "○" },
}

interface StatusBadgeProps {
  status: StatusType
  showIcon?: boolean
  className?: string
}

export function StatusBadge({ status, showIcon = true, className }: StatusBadgeProps) {
  const config = statusConfig[status] || { label: status, className: "bg-slate-100 text-slate-700", icon: "•" }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
        config.className,
        className,
      )}
    >
      {showIcon && <span>{config.icon}</span>}
      {config.label}
    </span>
  )
}
