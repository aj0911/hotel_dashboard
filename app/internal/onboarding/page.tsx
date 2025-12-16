"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Check, Building2, Phone, MessageSquare, FileText, CreditCard } from "lucide-react"

const steps = [
  { id: 1, title: "Hotel Details", icon: Building2 },
  { id: 2, title: "Channel Setup", icon: Phone },
  { id: 3, title: "WhatsApp Config", icon: MessageSquare },
  { id: 4, title: "Knowledge Base", icon: FileText },
  { id: 5, title: "Billing Plan", icon: CreditCard },
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    hotelName: "",
    address: "",
    city: "",
    state: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    voiceNumber: "",
    whatsappNumber: "",
    whatsappBusinessId: "",
    whatsappApiKey: "",
    hotelDescription: "",
    checkInTime: "14:00",
    checkOutTime: "11:00",
    plan: "starter",
    freeCredits: 500,
  })

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1)
  }

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const handleComplete = () => {
    alert("Hotel onboarding completed! Redirecting to hotel list...")
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">New Hotel Onboarding</h1>
        <p className="text-muted-foreground">Complete all steps to onboard a new hotel to GydeXP</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                  currentStep > step.id
                    ? "border-success bg-success text-success-foreground"
                    : currentStep === step.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-muted bg-background text-muted-foreground"
                }`}
              >
                {currentStep > step.id ? <Check className="h-5 w-5" /> : <step.icon className="h-5 w-5" />}
              </div>
              <span
                className={`mt-2 text-xs ${currentStep >= step.id ? "text-foreground font-medium" : "text-muted-foreground"}`}
              >
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={`mx-4 h-0.5 w-16 ${currentStep > step.id ? "bg-success" : "bg-muted"}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <Card>
        <CardHeader>
          <CardTitle>{steps[currentStep - 1].title}</CardTitle>
          <CardDescription>
            {currentStep === 1 && "Enter the basic hotel information"}
            {currentStep === 2 && "Configure voice channel settings"}
            {currentStep === 3 && "Set up WhatsApp Business integration"}
            {currentStep === 4 && "Add initial knowledge base content"}
            {currentStep === 5 && "Select billing plan and credits"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Step 1: Hotel Details */}
          {currentStep === 1 && (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="hotelName">Hotel Name *</Label>
                <Input
                  id="hotelName"
                  value={formData.hotelName}
                  onChange={(e) => setFormData({ ...formData, hotelName: e.target.value })}
                  placeholder="Enter hotel name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Enter city"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="address">Address *</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Enter full address"
                  rows={2}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="state">State *</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="maharashtra">Maharashtra</SelectItem>
                    <SelectItem value="karnataka">Karnataka</SelectItem>
                    <SelectItem value="goa">Goa</SelectItem>
                    <SelectItem value="kerala">Kerala</SelectItem>
                    <SelectItem value="rajasthan">Rajasthan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactName">Admin Contact Name *</Label>
                <Input
                  id="contactName"
                  value={formData.contactName}
                  onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                  placeholder="Enter contact name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactEmail">Admin Email *</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                  placeholder="admin@hotel.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactPhone">Admin Phone *</Label>
                <Input
                  id="contactPhone"
                  value={formData.contactPhone}
                  onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>
          )}

          {/* Step 2: Channel Setup */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="rounded-lg border border-border bg-accent/30 p-4">
                <h3 className="font-medium text-foreground mb-2">Voice Channel Configuration</h3>
                <p className="text-sm text-muted-foreground mb-4">Assign a phone number for voice AI interactions</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="voiceNumber">Assigned Voice Number</Label>
                    <Input
                      id="voiceNumber"
                      value={formData.voiceNumber}
                      onChange={(e) => setFormData({ ...formData, voiceNumber: e.target.value })}
                      placeholder="+91 1800 XXX XXXX"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Number Provider</Label>
                    <Select defaultValue="exotel">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="exotel">Exotel</SelectItem>
                        <SelectItem value="twilio">Twilio</SelectItem>
                        <SelectItem value="knowlarity">Knowlarity</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="enableVoice" defaultChecked />
                <Label htmlFor="enableVoice">Enable voice channel for this hotel</Label>
              </div>
            </div>
          )}

          {/* Step 3: WhatsApp Config */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="rounded-lg border border-border bg-accent/30 p-4">
                <h3 className="font-medium text-foreground mb-2">WhatsApp Business API</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Configure WhatsApp Business integration for messaging
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="whatsappNumber">WhatsApp Business Number</Label>
                    <Input
                      id="whatsappNumber"
                      value={formData.whatsappNumber}
                      onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                      placeholder="+91 98765 XXXXX"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="whatsappBusinessId">Business Account ID</Label>
                    <Input
                      id="whatsappBusinessId"
                      value={formData.whatsappBusinessId}
                      onChange={(e) => setFormData({ ...formData, whatsappBusinessId: e.target.value })}
                      placeholder="Enter WABA ID"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="whatsappApiKey">API Access Token</Label>
                    <Input
                      id="whatsappApiKey"
                      type="password"
                      value={formData.whatsappApiKey}
                      onChange={(e) => setFormData({ ...formData, whatsappApiKey: e.target.value })}
                      placeholder="Enter API token"
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="enableWhatsapp" defaultChecked />
                <Label htmlFor="enableWhatsapp">Enable WhatsApp channel for this hotel</Label>
              </div>
            </div>
          )}

          {/* Step 4: Knowledge Base */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="hotelDescription">Hotel Description</Label>
                <Textarea
                  id="hotelDescription"
                  value={formData.hotelDescription}
                  onChange={(e) => setFormData({ ...formData, hotelDescription: e.target.value })}
                  placeholder="Enter a brief description of the hotel for the AI to use..."
                  rows={4}
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="checkInTime">Check-in Time</Label>
                  <Input
                    id="checkInTime"
                    type="time"
                    value={formData.checkInTime}
                    onChange={(e) => setFormData({ ...formData, checkInTime: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="checkOutTime">Check-out Time</Label>
                  <Input
                    id="checkOutTime"
                    type="time"
                    value={formData.checkOutTime}
                    onChange={(e) => setFormData({ ...formData, checkOutTime: e.target.value })}
                  />
                </div>
              </div>
              <div className="rounded-lg border border-dashed border-border p-6 text-center">
                <FileText className="mx-auto h-10 w-10 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">
                  Drop files here or click to upload existing knowledge base documents
                </p>
                <p className="text-xs text-muted-foreground mt-1">Supported: PDF, DOCX, TXT, CSV</p>
                <Button variant="outline" size="sm" className="mt-4 bg-transparent">
                  Upload Documents
                </Button>
              </div>
            </div>
          )}

          {/* Step 5: Billing Plan */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  {
                    id: "starter",
                    name: "Starter",
                    price: "₹4,999",
                    credits: 500,
                    features: ["500 free credits", "Voice + WhatsApp", "Basic support"],
                  },
                  {
                    id: "growth",
                    name: "Growth",
                    price: "₹9,999",
                    credits: 1500,
                    features: ["1500 free credits", "Priority support", "Advanced analytics"],
                  },
                  {
                    id: "enterprise",
                    name: "Enterprise",
                    price: "Custom",
                    credits: 5000,
                    features: ["5000+ free credits", "Dedicated support", "Custom integrations"],
                  },
                ].map((plan) => (
                  <div
                    key={plan.id}
                    className={`cursor-pointer rounded-lg border-2 p-4 transition-all ${
                      formData.plan === plan.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => setFormData({ ...formData, plan: plan.id, freeCredits: plan.credits })}
                  >
                    <h3 className="font-semibold text-foreground">{plan.name}</h3>
                    <p className="text-2xl font-bold text-primary mt-1">{plan.price}</p>
                    <p className="text-xs text-muted-foreground">per month</p>
                    <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-success" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                <Label htmlFor="freeCredits">Initial Free Credits</Label>
                <Input
                  id="freeCredits"
                  type="number"
                  value={formData.freeCredits}
                  onChange={(e) => setFormData({ ...formData, freeCredits: Number.parseInt(e.target.value) || 0 })}
                />
                <p className="text-xs text-muted-foreground">You can adjust the initial free credits for this hotel</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={handleBack} disabled={currentStep === 1}>
          Back
        </Button>
        {currentStep < 5 ? (
          <Button onClick={handleNext}>Continue</Button>
        ) : (
          <Button onClick={handleComplete} className="bg-success hover:bg-success/90">
            Complete Onboarding
          </Button>
        )}
      </div>
    </div>
  )
}
