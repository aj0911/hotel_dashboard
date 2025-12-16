"use client"

import { useState } from "react"
import { HotelAdminHeader } from "@/components/hotel-admin/header"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StatusBadge } from "@/components/ui/status-badge"
import { SourceBadge } from "@/components/ui/source-badge"
import { leads } from "@/lib/dummy-data"
import { Search, Plus, ChevronLeft, ChevronRight, MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LeadDetailModal } from "@/components/hotel-admin/lead-detail-modal"
import { AddLeadModal } from "@/components/hotel-admin/add-lead-modal"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const typeLabels: Record<string, { label: string; icon: string }> = {
  room: { label: "Room Inquiry", icon: "🏨" },
  corporate: { label: "Corporate", icon: "🏢" },
  event: { label: "Event", icon: "🎉" },
  group: { label: "Group", icon: "👥" },
}

export default function LeadsPage() {
  const [selectedLead, setSelectedLead] = useState<any>(null)
  const [addLeadOpen, setAddLeadOpen] = useState(false)

  const formatCurrency = (amount: number) => `₹${amount.toLocaleString("en-IN")}`

  return (
    <div className="min-h-screen">
      <HotelAdminHeader
        title="LEADS"
        action={
          <Button onClick={() => setAddLeadOpen(true)}>
            <Plus size={16} className="mr-2" />
            Add Lead
          </Button>
        }
      />

      <div className="p-6 space-y-4">
        {/* Search and Filters */}
        <Card>
          <CardContent className="p-4 space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search by name, phone..." className="pl-10" />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="contacted">Contacted</SelectItem>
                  <SelectItem value="qualified">Qualified</SelectItem>
                  <SelectItem value="lost">Lost</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="room">Room</SelectItem>
                  <SelectItem value="corporate">Corporate</SelectItem>
                  <SelectItem value="event">Event</SelectItem>
                  <SelectItem value="group">Group</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sources</SelectItem>
                  <SelectItem value="voice">Voice</SelectItem>
                  <SelectItem value="whatsapp">WhatsApp</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Leads Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b text-left text-sm text-muted-foreground bg-muted/30">
                    <th className="p-3 font-medium">Name</th>
                    <th className="p-3 font-medium">Phone</th>
                    <th className="p-3 font-medium">Type</th>
                    <th className="p-3 font-medium">Source</th>
                    <th className="p-3 font-medium">Expected Value</th>
                    <th className="p-3 font-medium">Status</th>
                    <th className="p-3 font-medium">Created</th>
                    <th className="p-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => {
                    const type = typeLabels[lead.type] || { label: lead.type, icon: "📋" }

                    return (
                      <tr
                        key={lead.id}
                        className="border-b last:border-0 hover:bg-muted/30 cursor-pointer"
                        onClick={() => setSelectedLead(lead)}
                      >
                        <td className="p-3 text-sm font-medium">{lead.name}</td>
                        <td className="p-3 text-sm text-muted-foreground">{lead.phone}</td>
                        <td className="p-3 text-sm">
                          <span className="inline-flex items-center gap-1">
                            <span>{type.icon}</span>
                            {type.label}
                          </span>
                        </td>
                        <td className="p-3">
                          <SourceBadge source={lead.source as any} />
                        </td>
                        <td className="p-3 text-sm font-medium">{formatCurrency(lead.expectedValue)}</td>
                        <td className="p-3">
                          <StatusBadge status={lead.status as any} />
                        </td>
                        <td className="p-3 text-sm text-muted-foreground">
                          {lead.createdAt.split(" ")[0]} {lead.createdAt.split(" ")[1]}
                        </td>
                        <td className="p-3" onClick={(e) => e.stopPropagation()}>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreVertical size={16} />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => setSelectedLead(lead)}>View</DropdownMenuItem>
                              <DropdownMenuItem>Call</DropdownMenuItem>
                              <DropdownMenuItem>WhatsApp</DropdownMenuItem>
                              <DropdownMenuItem>Convert to Booking</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between p-4 border-t">
              <p className="text-sm text-muted-foreground">Showing 1-4 of 45 leads</p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>
                  <ChevronLeft size={16} />
                </Button>
                <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
                  1
                </Button>
                <Button variant="outline" size="sm">
                  2
                </Button>
                <Button variant="outline" size="sm">
                  3
                </Button>
                <span className="text-sm text-muted-foreground">...</span>
                <Button variant="outline" size="sm">
                  5
                </Button>
                <Button variant="outline" size="sm">
                  <ChevronRight size={16} />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <LeadDetailModal lead={selectedLead} onClose={() => setSelectedLead(null)} />
      <AddLeadModal open={addLeadOpen} onClose={() => setAddLeadOpen(false)} />
    </div>
  )
}
