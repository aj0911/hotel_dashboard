"use client"

import { useState } from "react"
import { HotelAdminHeader } from "@/components/hotel-admin/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { billingData } from "@/lib/dummy-data"
import { StatusBadge } from "@/components/ui/status-badge"
import { Download, Eye, CreditCard, Phone, MessageCircle } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { InvoiceDetailModal } from "@/components/hotel-admin/invoice-detail-modal"

export default function BillingPage() {
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null)

  const formatCurrency = (amount: number) => `₹${amount.toLocaleString("en-IN")}`
  const freeCreditsUsedPercent = (billingData.freeCredits.used / billingData.freeCredits.total) * 100

  return (
    <div className="min-h-screen">
      <HotelAdminHeader title="BILLING" />

      <div className="p-6 space-y-6">
        {/* Current Plan */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">CURRENT PLAN</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-6">
              <div>
                <p className="text-sm text-muted-foreground">Plan</p>
                <p className="font-semibold">{billingData.plan}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Monthly Admin Fee</p>
                <p className="font-semibold">{formatCurrency(billingData.monthlyFee)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">AI Credit Rate</p>
                <p className="font-semibold">{formatCurrency(billingData.creditRate)}/credit</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Billing Cycle</p>
                <p className="font-semibold">Dec 1 - Dec 31, 2025</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Free Credits */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">FREE CREDITS</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">
                {billingData.freeCredits.remaining} / {billingData.freeCredits.total} remaining
              </span>
              <span className="text-sm text-muted-foreground">{Math.round(freeCreditsUsedPercent)}% used</span>
            </div>
            <Progress value={freeCreditsUsedPercent} className="h-2" />
            <p className="text-xs text-muted-foreground">
              You received 200 free credits as a signup bonus. These never expire.
            </p>
          </CardContent>
        </Card>

        {/* Current Month Usage */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">CURRENT MONTH USAGE (December 2025)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Phone size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Voice Agent</span>
                </div>
                <p className="text-2xl font-bold">{billingData.currentMonthUsage.voice.credits} credits</p>
                <p className="text-sm text-muted-foreground">{billingData.currentMonthUsage.voice.calls} calls</p>
              </div>
              <div className="p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <MessageCircle size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">WhatsApp Agent</span>
                </div>
                <p className="text-2xl font-bold">{billingData.currentMonthUsage.whatsapp.credits} credits</p>
                <p className="text-sm text-muted-foreground">{billingData.currentMonthUsage.whatsapp.chats} chats</p>
              </div>
              <div className="p-4 bg-primary/10 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CreditCard size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Total This Month</span>
                </div>
                <p className="text-2xl font-bold">{billingData.currentMonthUsage.total} credits</p>
                <p className="text-sm text-muted-foreground">
                  {formatCurrency(billingData.currentMonthUsage.total)} (estimated)
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Invoice History */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">INVOICE HISTORY</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b text-left text-sm text-muted-foreground">
                    <th className="pb-3 font-medium">Invoice</th>
                    <th className="pb-3 font-medium">Period</th>
                    <th className="pb-3 font-medium">Admin Fee</th>
                    <th className="pb-3 font-medium">AI Usage</th>
                    <th className="pb-3 font-medium">Taxes</th>
                    <th className="pb-3 font-medium">Total</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {billingData.invoices.map((invoice) => (
                    <tr key={invoice.id} className="border-b last:border-0">
                      <td className="py-3 text-sm font-medium">{invoice.id}</td>
                      <td className="py-3 text-sm">{invoice.month}</td>
                      <td className="py-3 text-sm">{formatCurrency(invoice.adminFee)}</td>
                      <td className="py-3 text-sm">{formatCurrency(invoice.aiUsage)}</td>
                      <td className="py-3 text-sm">{formatCurrency(invoice.taxes)}</td>
                      <td className="py-3 text-sm font-semibold">{formatCurrency(invoice.total)}</td>
                      <td className="py-3">
                        <StatusBadge status={invoice.status as any} />
                      </td>
                      <td className="py-3">
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon" onClick={() => setSelectedInvoice(invoice)}>
                            <Eye size={16} />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Download size={16} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      <InvoiceDetailModal invoice={selectedInvoice} onClose={() => setSelectedInvoice(null)} />
    </div>
  )
}
