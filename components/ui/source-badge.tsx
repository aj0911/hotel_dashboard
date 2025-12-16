import { cn } from "@/lib/utils"
import { Phone, MessageCircle, UserRound, Globe } from "lucide-react"

type SourceType = "voice" | "whatsapp" | "walkin" | "ota" | "other"

const sourceConfig: Record<SourceType, { label: string; className: string; Icon: typeof Phone }> = {
  voice: { label: "Voice", className: "bg-blue-100 text-blue-700", Icon: Phone },
  whatsapp: { label: "WhatsApp", className: "bg-green-100 text-green-700", Icon: MessageCircle },
  walkin: { label: "Walk-in", className: "bg-slate-100 text-slate-700", Icon: UserRound },
  ota: { label: "OTA", className: "bg-purple-100 text-purple-700", Icon: Globe },
  other: { label: "Other", className: "bg-slate-100 text-slate-700", Icon: Globe },
}

interface SourceBadgeProps {
  source: SourceType
  showIcon?: boolean
  className?: string
}

export function SourceBadge({ source, showIcon = true, className }: SourceBadgeProps) {
  const config = sourceConfig[source] || sourceConfig.other
  const { Icon } = config

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
        config.className,
        className,
      )}
    >
      {showIcon && <Icon size={12} />}
      {config.label}
    </span>
  )
}
