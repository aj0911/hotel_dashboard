"use client"

import { useState } from "react"
import { InternalHeader } from "@/components/internal/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { StatusBadge } from "@/components/ui/status-badge"
import { MetricCard } from "@/components/ui/metric-card"
import { hotelData, billingData } from "@/lib/dummy-data"
import { ArrowLeft, Phone, MessageCircle, ExternalLink, Save, Key, Pause, Trash2, Plus } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"

export default function HotelDetailPage() {
  const [activeTab, setActiveTab] = useState("overview")

  const formatCurrency = (amount: number) => `₹${amount.toLocaleString("en-IN")}`
  const freeCreditsUsedPercent = (billingData.freeCredits.used / billingData.freeCredits.total) * 100

  return (
    <div className="min-h-screen">
      <InternalHeader
        title=""
        action={
          <Link href="/internal/hotels">
            <Button variant="ghost">
              <ArrowLeft size={16} className="mr-2" />
              Back to Hotels
            </Button>
          </Link>
        }
      />

      <div className="p-6 space-y-6">
        {/* Hotel Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">{hotelData.name}</h1>
            <p className="text-muted-foreground">{hotelData.location}</p>
          </div>
          <StatusBadge status="active" className="text-sm px-3 py-1" />
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-5 w-full max-w-xl">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="config">Config</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
            <TabsTrigger value="metrics">Metrics</TabsTrigger>
            <TabsTrigger value="support">Support</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6 mt-6">
            {/* Quick Stats */}
            <div className="grid gap-4 md:grid-cols-4">
              <MetricCard title="Bookings" value="78" />
              <MetricCard title="Revenue" value="₹4.8L" />
              <MetricCard title="Voice Calls" value="156" />
              <MetricCard title="WA Chats" value="234" />
            </div>

            {/* Assigned Channels */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">ASSIGNED CHANNELS</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Phone size={18} className="text-muted-foreground" />
                    <span>Voice: {hotelData.voiceNumber}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status="active" />
                    <Button variant="outline" size="sm">
                      Change Number
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <MessageCircle size={18} className="text-muted-foreground" />
                    <span>WA: {hotelData.whatsappNumber}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status="active" />
                    <Button variant="outline" size="sm">
                      Change Number
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hotel Info & Admin */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">HOTEL INFO</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Name:</span>
                    <span>{hotelData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Address:</span>
                    <span>{hotelData.address}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">GST:</span>
                    <span>{hotelData.gst}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Contact:</span>
                    <span>{hotelData.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Onboarded:</span>
                    <span>{hotelData.onboardedDate}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">ADMIN ACCOUNTS</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <p className="font-medium">rahul@hotelsunrise.com</p>
                    <p className="text-sm text-muted-foreground">Admin - Last login: 2h ago</p>
                    <Button variant="link" className="p-0 h-auto text-sm">
                      <Key size={14} className="mr-1" />
                      Reset Password
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">QUICK ACTIONS</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline">
                    <ExternalLink size={14} className="mr-2" />
                    Access Admin Panel
                  </Button>
                  <Button variant="outline">
                    <Pause size={14} className="mr-2" />
                    Pause Services
                  </Button>
                  <Button variant="outline">
                    <Key size={14} className="mr-2" />
                    Reset Admin Password
                  </Button>
                  <Button variant="outline" className="text-destructive hover:text-destructive bg-transparent">
                    <Trash2 size={14} className="mr-2" />
                    Delete Hotel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Config Tab */}
          <TabsContent value="config" className="space-y-6 mt-6">
            <Card>
              <CardContent className="p-6">
                <Tabs defaultValue="info">
                  <TabsList className="mb-4">
                    <TabsTrigger value="info">Hotel Info</TabsTrigger>
                    <TabsTrigger value="rooms">Room Types</TabsTrigger>
                    <TabsTrigger value="pricing">Pricing</TabsTrigger>
                    <TabsTrigger value="kb">Knowledge Base</TabsTrigger>
                  </TabsList>

                  <TabsContent value="info" className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Hotel Name</Label>
                        <Input defaultValue={hotelData.name} />
                      </div>
                      <div className="space-y-2">
                        <Label>Contact Phone</Label>
                        <Input defaultValue={hotelData.phone} />
                      </div>
                      <div className="space-y-2">
                        <Label>Contact Email</Label>
                        <Input defaultValue={hotelData.email} />
                      </div>
                      <div className="space-y-2">
                        <Label>GST Number</Label>
                        <Input defaultValue={hotelData.gst} />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label>Address</Label>
                        <Input defaultValue={hotelData.address} />
                      </div>
                    </div>
                    <Button className="bg-emerald-600 hover:bg-emerald-700">
                      <Save size={16} className="mr-2" />
                      Save
                    </Button>
                  </TabsContent>

                  <TabsContent value="rooms">
                    <p className="text-muted-foreground">Room configuration panel...</p>
                  </TabsContent>

                  <TabsContent value="pricing">
                    <p className="text-muted-foreground">Pricing configuration panel...</p>
                  </TabsContent>

                  <TabsContent value="kb">
                    <p className="text-muted-foreground">Knowledge base editor...</p>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Billing Tab */}
          <TabsContent value="billing" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">BILLING STATUS</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground">Account Status</p>
                    <StatusBadge status="active" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Plan</p>
                    <p className="font-medium">Admin + AI Agents</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Billing Cycle</p>
                    <p className="font-medium">Dec 1 - Dec 31</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Next Invoice</p>
                    <p className="font-medium">Jan 1, 2026</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">CREDIT ACCOUNT</CardTitle>
                <Button variant="outline" size="sm">
                  <Plus size={14} className="mr-1" />
                  Add Bonus Credits
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Free Credits: {billingData.freeCredits.remaining} / 200 remaining</span>
                  <span className="text-sm text-muted-foreground">{Math.round(freeCreditsUsedPercent)}% used</span>
                </div>
                <Progress value={freeCreditsUsedPercent} className="h-2" />
                <Separator />
                <div>
                  <p className="text-sm text-muted-foreground mb-1">This Month Usage</p>
                  <p className="text-xl font-bold">312 credits ({formatCurrency(312)})</p>
                  <div className="text-sm text-muted-foreground mt-1">
                    Voice: 198 credits (156 calls) | WhatsApp: 114 credits (234 chats)
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">INVOICE HISTORY</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {billingData.invoices.map((inv) => (
                    <div key={inv.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-sm">{inv.id}</span>
                        <span className="text-sm">{inv.month}</span>
                        <span className="font-medium">{formatCurrency(inv.total)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={inv.status as any} />
                        {inv.status === "pending" && (
                          <Button variant="outline" size="sm">
                            Send Reminder
                          </Button>
                        )}
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Metrics Tab */}
          <TabsContent value="metrics" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">BOOKING METRICS</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-4">
                  <div className="p-4 bg-muted/30 rounded-lg text-center">
                    <p className="text-2xl font-bold">78</p>
                    <p className="text-sm text-muted-foreground">Bookings</p>
                    <p className="text-xs text-emerald-600">+12%</p>
                  </div>
                  <div className="p-4 bg-muted/30 rounded-lg text-center">
                    <p className="text-2xl font-bold">₹4.8L</p>
                    <p className="text-sm text-muted-foreground">Revenue</p>
                    <p className="text-xs text-emerald-600">+18%</p>
                  </div>
                  <div className="p-4 bg-muted/30 rounded-lg text-center">
                    <p className="text-2xl font-bold">₹6,154</p>
                    <p className="text-sm text-muted-foreground">Avg Value</p>
                    <p className="text-xs text-emerald-600">+5%</p>
                  </div>
                  <div className="p-4 bg-muted/30 rounded-lg text-center">
                    <p className="text-2xl font-bold">34%</p>
                    <p className="text-sm text-muted-foreground">Conversion</p>
                    <p className="text-xs text-emerald-600">+8%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">AI PERFORMANCE</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-3">VOICE AGENT</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Calls:</span>
                        <span>156</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Avg Duration:</span>
                        <span>3m 24s</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Booking Rate:</span>
                        <span>32%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Tool Success:</span>
                        <span>98.5%</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-3">WHATSAPP AGENT</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Chats:</span>
                        <span>234</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Avg Messages:</span>
                        <span>8</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Booking Rate:</span>
                        <span>28%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Tool Success:</span>
                        <span>99.1%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Support Tab */}
          <TabsContent value="support" className="space-y-6 mt-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">INTERNAL NOTES</CardTitle>
                <Button variant="outline" size="sm">
                  <Plus size={14} className="mr-1" />
                  Add Note
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 border rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Dec 15, 2025 - Amit (Onboarding)</p>
                  <p className="text-sm">
                    Hotel owner requested specific voice greeting. Updated knowledge base with custom welcome message.
                  </p>
                </div>
                <div className="p-3 border rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Dec 10, 2025 - Priya (Support)</p>
                  <p className="text-sm">Resolved Razorpay integration issue. Test payment successful.</p>
                </div>
                <div className="p-3 border rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Dec 1, 2025 - Amit (Onboarding)</p>
                  <p className="text-sm">Onboarding completed. Hotel owner is tech-savvy and enthusiastic.</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">COMMUNICATION LOG</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-4 p-2 border-b">
                    <span className="text-muted-foreground w-16">Dec 14</span>
                    <span className="px-2 py-0.5 bg-muted rounded text-xs">Email</span>
                    <span>Invoice #GYD-2025-002 sent to hotel</span>
                  </div>
                  <div className="flex items-center gap-4 p-2 border-b">
                    <span className="text-muted-foreground w-16">Dec 10</span>
                    <span className="px-2 py-0.5 bg-muted rounded text-xs">Call</span>
                    <span>Support call with owner - 15 min</span>
                  </div>
                  <div className="flex items-center gap-4 p-2">
                    <span className="text-muted-foreground w-16">Dec 1</span>
                    <span className="px-2 py-0.5 bg-muted rounded text-xs">Email</span>
                    <span>Welcome email with credentials sent</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">QUICK ACTIONS</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm">
                    Send Email
                  </Button>
                  <Button variant="outline" size="sm">
                    Log Call
                  </Button>
                  <Button variant="outline" size="sm">
                    Add Note
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
