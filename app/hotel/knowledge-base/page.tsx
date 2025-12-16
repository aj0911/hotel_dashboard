"use client"

import { useState } from "react"
import { HotelAdminHeader } from "@/components/hotel-admin/header"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { knowledgeBase } from "@/lib/dummy-data"
import { Save, Plus, Trash2 } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export default function KnowledgeBasePage() {
  const [activeTab, setActiveTab] = useState("hotel-info")

  return (
    <div className="min-h-screen">
      <HotelAdminHeader
        title="KNOWLEDGE BASE"
        action={
          <Button>
            <Save size={16} className="mr-2" />
            Save Changes
          </Button>
        }
      />

      <div className="p-6">
        <Card>
          <CardContent className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid grid-cols-3 lg:grid-cols-6 mb-6">
                <TabsTrigger value="hotel-info">Hotel Info</TabsTrigger>
                <TabsTrigger value="rooms">Rooms</TabsTrigger>
                <TabsTrigger value="pricing">Pricing</TabsTrigger>
                <TabsTrigger value="policies">Policies</TabsTrigger>
                <TabsTrigger value="faqs">FAQs</TabsTrigger>
                <TabsTrigger value="amenities">Amenities</TabsTrigger>
              </TabsList>

              {/* Hotel Info Tab */}
              <TabsContent value="hotel-info" className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="hotelName">Hotel Name</Label>
                    <Input id="hotelName" defaultValue={knowledgeBase.hotelInfo.name} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactPhone">Contact Phone</Label>
                    <Input id="contactPhone" defaultValue={knowledgeBase.hotelInfo.contactPhone} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Contact Email</Label>
                    <Input id="contactEmail" defaultValue={knowledgeBase.hotelInfo.contactEmail} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="checkInTime">Check-in Time</Label>
                      <Input id="checkInTime" defaultValue={knowledgeBase.hotelInfo.checkInTime} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="checkOutTime">Check-out Time</Label>
                      <Input id="checkOutTime" defaultValue={knowledgeBase.hotelInfo.checkOutTime} />
                    </div>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" defaultValue={knowledgeBase.hotelInfo.description} rows={4} />
                  </div>
                </div>
              </TabsContent>

              {/* Rooms Tab */}
              <TabsContent value="rooms" className="space-y-6">
                {knowledgeBase.rooms.map((room, index) => (
                  <Card key={room.id} className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold">Room Type {index + 1}</h3>
                      <Button variant="ghost" size="icon" className="text-destructive">
                        <Trash2 size={16} />
                      </Button>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                      <div className="space-y-2">
                        <Label>Room Name</Label>
                        <Input defaultValue={room.name} />
                      </div>
                      <div className="space-y-2">
                        <Label>Base Rate/Night (₹)</Label>
                        <Input type="number" defaultValue={room.rate} />
                      </div>
                      <div className="space-y-2">
                        <Label>Room Count</Label>
                        <Input type="number" defaultValue={room.count} />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-2">
                          <Label>Max Adults</Label>
                          <Input type="number" defaultValue={room.maxAdults} />
                        </div>
                        <div className="space-y-2">
                          <Label>Max Children</Label>
                          <Input type="number" defaultValue={room.maxChildren} />
                        </div>
                      </div>
                      <div className="space-y-2 md:col-span-2 lg:col-span-4">
                        <Label>Amenities</Label>
                        <div className="flex flex-wrap gap-4 mt-2">
                          {["AC", "TV", "WiFi", "Bathroom", "Work Desk", "Balcony", "Sea View", "Mini Bar"].map(
                            (amenity) => (
                              <div key={amenity} className="flex items-center gap-2">
                                <Checkbox
                                  id={`${room.id}-${amenity}`}
                                  defaultChecked={room.amenities.includes(amenity)}
                                />
                                <label htmlFor={`${room.id}-${amenity}`} className="text-sm">
                                  {amenity}
                                </label>
                              </div>
                            ),
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
                <Button variant="outline">
                  <Plus size={16} className="mr-2" />
                  Add Room Type
                </Button>
              </TabsContent>

              {/* Pricing Tab */}
              <TabsContent value="pricing" className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-4">TAX CONFIGURATION</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="gst" id="gst-0" />
                      <label htmlFor="gst-0" className="text-sm">
                        0% (Rooms below ₹1000)
                      </label>
                    </div>
                    <div className="flex items-center gap-3">
                      <input type="radio" name="gst" id="gst-12" defaultChecked />
                      <label htmlFor="gst-12" className="text-sm">
                        12% (Rooms ₹1000 - ₹7500)
                      </label>
                    </div>
                    <div className="flex items-center gap-3">
                      <input type="radio" name="gst" id="gst-18" />
                      <label htmlFor="gst-18" className="text-sm">
                        18% (Rooms above ₹7500)
                      </label>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-semibold mb-4">CHILD POLICY</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Children below age (stay FREE)</Label>
                      <Input type="number" defaultValue={knowledgeBase.pricing.childFreeAge} />
                    </div>
                    <div className="space-y-2">
                      <Label>Children above charged at (% of adult rate)</Label>
                      <Input type="number" defaultValue={knowledgeBase.pricing.childChargePercent} />
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-semibold mb-4">EXTRA BED</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Checkbox id="extraBed" defaultChecked={knowledgeBase.pricing.extraBedAvailable} />
                      <label htmlFor="extraBed" className="text-sm">
                        Extra bed available
                      </label>
                    </div>
                    <div className="space-y-2 max-w-xs">
                      <Label>Extra bed charge per night (₹)</Label>
                      <Input type="number" defaultValue={knowledgeBase.pricing.extraBedCharge} />
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Policies Tab */}
              <TabsContent value="policies" className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="cancellation">Cancellation Policy</Label>
                  <Textarea id="cancellation" defaultValue={knowledgeBase.policies.cancellation} rows={3} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="payment">Payment Policy</Label>
                  <Textarea id="payment" defaultValue={knowledgeBase.policies.payment} rows={3} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="child">Child Policy</Label>
                  <Textarea id="child" defaultValue={knowledgeBase.policies.child} rows={2} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pet">Pet Policy</Label>
                  <Textarea id="pet" defaultValue={knowledgeBase.policies.pet} rows={2} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="smoking">Smoking Policy</Label>
                  <Textarea id="smoking" defaultValue={knowledgeBase.policies.smoking} rows={2} />
                </div>
              </TabsContent>

              {/* FAQs Tab */}
              <TabsContent value="faqs" className="space-y-6">
                {knowledgeBase.faqs.map((faq, index) => (
                  <Card key={index} className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-4">
                        <div className="space-y-2">
                          <Label>Question</Label>
                          <Input defaultValue={faq.question} />
                        </div>
                        <div className="space-y-2">
                          <Label>Answer</Label>
                          <Textarea defaultValue={faq.answer} rows={2} />
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="text-destructive">
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </Card>
                ))}
                <Button variant="outline">
                  <Plus size={16} className="mr-2" />
                  Add FAQ
                </Button>
              </TabsContent>

              {/* Amenities Tab */}
              <TabsContent value="amenities" className="space-y-6">
                {knowledgeBase.amenities.map((amenity, index) => (
                  <Card key={index} className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 grid gap-4 md:grid-cols-3">
                        <div className="space-y-2">
                          <Label>Amenity Name</Label>
                          <Input defaultValue={amenity.name} />
                        </div>
                        <div className="space-y-2">
                          <Label>Timing</Label>
                          <Input defaultValue={amenity.timing} />
                        </div>
                        <div className="space-y-2">
                          <Label>Charge</Label>
                          <Input defaultValue={amenity.charge} />
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="text-destructive">
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </Card>
                ))}
                <Button variant="outline">
                  <Plus size={16} className="mr-2" />
                  Add Amenity
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
