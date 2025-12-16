"use client"

import { useState } from "react"
import { HotelAdminHeader } from "@/components/hotel-admin/header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { hotelData } from "@/lib/dummy-data"
import { Save, Phone, MessageCircle, Link2, CheckCircle2 } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { StatusBadge } from "@/components/ui/status-badge"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile")

  return (
    <div className="min-h-screen">
      <HotelAdminHeader title="SETTINGS" />

      <div className="p-6">
        <Card>
          <CardContent className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid grid-cols-2 lg:grid-cols-4 mb-6">
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="channels">Channels</TabsTrigger>
                <TabsTrigger value="payment">Payment</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile" className="space-y-6">
                <h2 className="text-lg font-semibold">HOTEL PROFILE</h2>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="hotelName">Hotel Name</Label>
                    <Input id="hotelName" defaultValue={hotelData.name} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactPhone">Contact Phone</Label>
                    <Input id="contactPhone" defaultValue={hotelData.phone} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Contact Email</Label>
                    <Input id="contactEmail" defaultValue={hotelData.email} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gst">GST Number</Label>
                    <Input id="gst" defaultValue={hotelData.gst} />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="address">Address</Label>
                    <Textarea id="address" defaultValue={hotelData.address} rows={2} />
                  </div>
                </div>

                <Separator />

                <h3 className="font-semibold">ADMIN ACCOUNTS</h3>
                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">rahul@hotelsunrise.com</p>
                      <p className="text-sm text-muted-foreground">Admin - Last login: 2 hours ago</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Change Password
                    </Button>
                  </div>
                </Card>

                <Button>
                  <Save size={16} className="mr-2" />
                  Save Changes
                </Button>
              </TabsContent>

              {/* Channels Tab */}
              <TabsContent value="channels" className="space-y-6">
                <h2 className="text-lg font-semibold">ASSIGNED NUMBERS</h2>

                {/* Voice Number */}
                <Card className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Phone size={18} className="text-muted-foreground" />
                    <h3 className="font-medium">Voice Agent Number</h3>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <span className="font-mono">{hotelData.voiceNumber}</span>
                    <StatusBadge status="active" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">Assigned: {hotelData.onboardedDate}</p>
                </Card>

                {/* WhatsApp Number */}
                <Card className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <MessageCircle size={18} className="text-muted-foreground" />
                    <h3 className="font-medium">WhatsApp Agent Number</h3>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <span className="font-mono">{hotelData.whatsappNumber}</span>
                    <StatusBadge status="active" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">Assigned: {hotelData.onboardedDate}</p>
                </Card>

                <Separator />

                <h3 className="font-semibold">REQUEST NUMBER CHANGE</h3>
                <Card className="p-4 space-y-4">
                  <div className="space-y-2">
                    <Label>Which number do you want to change?</Label>
                    <Select>
                      <SelectTrigger className="w-64">
                        <SelectValue placeholder="Select number type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="voice">Voice Agent Number</SelectItem>
                        <SelectItem value="whatsapp">WhatsApp Agent Number</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="changeReason">
                      Reason for change <span className="text-destructive">*</span>
                    </Label>
                    <Textarea id="changeReason" placeholder="Explain why you need to change the number..." rows={2} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="preferredNumber">Preferred number (optional)</Label>
                    <Input id="preferredNumber" placeholder="+91" />
                  </div>
                  <Button variant="outline">Submit Request</Button>
                </Card>
              </TabsContent>

              {/* Payment Tab */}
              <TabsContent value="payment" className="space-y-6">
                <h2 className="text-lg font-semibold">RAZORPAY CONFIGURATION</h2>

                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="text-emerald-600" size={18} />
                      <span className="font-medium">Connected</span>
                    </div>
                    <span className="text-sm text-muted-foreground">Last verified: December 14, 2025</span>
                  </div>
                </Card>

                <div className="space-y-4">
                  <h3 className="font-semibold">API CREDENTIALS</h3>
                  <div className="space-y-2">
                    <Label htmlFor="razorpayKey">Razorpay Key ID</Label>
                    <Input id="razorpayKey" defaultValue="rzp_live_xxxxxxxxxxxx" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="razorpaySecret">Razorpay Key Secret</Label>
                    <Input id="razorpaySecret" type="password" defaultValue="••••••••••••••••••••" />
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline">
                      <Link2 size={16} className="mr-2" />
                      Test Connection
                    </Button>
                    <Button>
                      <Save size={16} className="mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </div>

                <Separator />

                <h3 className="font-semibold">RECENT TRANSACTIONS</h3>
                <Card className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span>Dec 15</span>
                      <span className="font-mono text-xs">pay_NxR5kPq...</span>
                      <span>Booking #1234</span>
                      <span className="font-medium">₹8,400</span>
                      <StatusBadge status="paid" />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Dec 14</span>
                      <span className="font-mono text-xs">pay_NxQ4jPm...</span>
                      <span>Booking #1233</span>
                      <span className="font-medium">₹12,000</span>
                      <StatusBadge status="paid" />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Dec 14</span>
                      <span className="font-mono text-xs">pay_NxP3hNk...</span>
                      <span>Booking #1232</span>
                      <span className="font-medium">₹4,200</span>
                      <StatusBadge status="cancelled" />
                    </div>
                  </div>
                </Card>
              </TabsContent>

              {/* Notifications Tab */}
              <TabsContent value="notifications" className="space-y-6">
                <h2 className="text-lg font-semibold">EMAIL NOTIFICATIONS</h2>

                <Card className="p-4 space-y-4">
                  <div className="flex items-start gap-3">
                    <Checkbox id="newBooking" defaultChecked />
                    <div>
                      <label htmlFor="newBooking" className="font-medium cursor-pointer">
                        New Booking Alerts
                      </label>
                      <p className="text-sm text-muted-foreground">Get notified when a new booking is confirmed</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-start gap-3">
                    <Checkbox id="pendingPayment" defaultChecked />
                    <div>
                      <label htmlFor="pendingPayment" className="font-medium cursor-pointer">
                        Pending Payment Reminders
                      </label>
                      <p className="text-sm text-muted-foreground">Receive alerts for bookings awaiting payment</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-start gap-3">
                    <Checkbox id="dailySummary" defaultChecked />
                    <div>
                      <label htmlFor="dailySummary" className="font-medium cursor-pointer">
                        Daily Summary
                      </label>
                      <p className="text-sm text-muted-foreground">Receive daily summary at 9:00 AM</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-start gap-3">
                    <Checkbox id="cancellations" />
                    <div>
                      <label htmlFor="cancellations" className="font-medium cursor-pointer">
                        Cancellation Requests
                      </label>
                      <p className="text-sm text-muted-foreground">Get notified when guests request cancellations</p>
                    </div>
                  </div>
                </Card>

                <Button>
                  <Save size={16} className="mr-2" />
                  Save Changes
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
