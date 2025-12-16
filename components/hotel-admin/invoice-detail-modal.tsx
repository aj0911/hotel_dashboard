"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { X, Download } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { StatusBadge } from "@/components/ui/status-badge"

interface InvoiceDetailModalProps {
  invoice: any
  onClose: () => void
}

export function InvoiceDetailModal({ invoice, onClose }: InvoiceDetailModalProps) {
  if (!invoice) return null

  const formatCurrency = (amount: number) => `₹${amount.toLocaleString("en-IN")}`

  return (
    <Dialog open={!!invoice} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>INVOICE {invoice.id}</DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X size={18} />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Info */}
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-muted-foreground">Period</p>
              <p className="font-medium">{invoice.month}</p>
            </div>
            <StatusBadge status={invoice.status} />
          </div>

          <Separator />

          {/* Line Items */}
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Admin Panel (Monthly)</span>
              <span>{formatCurrency(invoice.adminFee)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>AI Usage ({invoice.aiUsage} credits)</span>
              <span>{formatCurrency(invoice.aiUsage)}</span>
            </div>
            <Separator />
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>{formatCurrency(invoice.adminFee + invoice.aiUsage)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>GST (18%)</span>
              <span>{formatCurrency(invoice.taxes)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span className="text-lg">{formatCurrency(invoice.total)}</span>
            </div>
          </div>

          <Separator />

          {/* Status Info */}
          <div>
            {invoice.status === "pending" ? (
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Due Date: {invoice.dueDate}</p>
                <Button className="w-full">Pay Now</Button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Paid on: {invoice.paidDate}</p>
            )}
          </div>

          <Button variant="outline" className="w-full bg-transparent">
            <Download size={16} className="mr-2" />
            Download PDF
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
