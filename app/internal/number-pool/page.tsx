"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Phone, MessageSquare, Building2, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const numbers = [
  {
    id: "1",
    number: "+91 1800 123 4567",
    type: "voice",
    provider: "Exotel",
    status: "assigned",
    hotel: "Taj Palace Delhi",
    assignedDate: "2024-01-15",
  },
  {
    id: "2",
    number: "+91 1800 123 4568",
    type: "voice",
    provider: "Exotel",
    status: "available",
    hotel: null,
    assignedDate: null,
  },
  {
    id: "3",
    number: "+91 98765 43210",
    type: "whatsapp",
    provider: "Meta",
    status: "assigned",
    hotel: "Oberoi Mumbai",
    assignedDate: "2024-02-01",
  },
  {
    id: "4",
    number: "+91 1800 123 4569",
    type: "voice",
    provider: "Twilio",
    status: "available",
    hotel: null,
    assignedDate: null,
  },
  {
    id: "5",
    number: "+91 98765 43211",
    type: "whatsapp",
    provider: "Meta",
    status: "assigned",
    hotel: "Leela Goa",
    assignedDate: "2024-01-20",
  },
  {
    id: "6",
    number: "+91 1800 123 4570",
    type: "voice",
    provider: "Knowlarity",
    status: "reserved",
    hotel: null,
    assignedDate: null,
  },
  {
    id: "7",
    number: "+91 98765 43212",
    type: "whatsapp",
    provider: "Meta",
    status: "available",
    hotel: null,
    assignedDate: null,
  },
]

export default function NumberPoolPage() {
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [isAddOpen, setIsAddOpen] = useState(false)

  const filteredNumbers = numbers.filter((num) => {
    const matchesSearch =
      num.number.toLowerCase().includes(search.toLowerCase()) ||
      (num.hotel && num.hotel.toLowerCase().includes(search.toLowerCase()))
    const matchesType = typeFilter === "all" || num.type === typeFilter
    const matchesStatus = statusFilter === "all" || num.status === statusFilter
    return matchesSearch && matchesType && matchesStatus
  })

  const stats = {
    total: numbers.length,
    voice: numbers.filter((n) => n.type === "voice").length,
    whatsapp: numbers.filter((n) => n.type === "whatsapp").length,
    available: numbers.filter((n) => n.status === "available").length,
    assigned: numbers.filter((n) => n.status === "assigned").length,
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Number Pool Management</h1>
          <p className="text-muted-foreground">Manage voice and WhatsApp numbers across hotels</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Number
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Number</DialogTitle>
              <DialogDescription>Add a new phone number to the pool</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <Input placeholder="+91 XXXX XXX XXX" />
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="voice">Voice</SelectItem>
                    <SelectItem value="whatsapp">WhatsApp</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Provider</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select provider" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="exotel">Exotel</SelectItem>
                    <SelectItem value="twilio">Twilio</SelectItem>
                    <SelectItem value="knowlarity">Knowlarity</SelectItem>
                    <SelectItem value="meta">Meta</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsAddOpen(false)}>Add Number</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">Total Numbers</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              <span className="text-2xl font-bold">{stats.voice}</span>
            </div>
            <p className="text-xs text-muted-foreground">Voice Numbers</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-success" />
              <span className="text-2xl font-bold">{stats.whatsapp}</span>
            </div>
            <p className="text-xs text-muted-foreground">WhatsApp Numbers</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-success">{stats.available}</div>
            <p className="text-xs text-muted-foreground">Available</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-primary">{stats.assigned}</div>
            <p className="text-xs text-muted-foreground">Assigned</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search numbers or hotels..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="voice">Voice</SelectItem>
                <SelectItem value="whatsapp">WhatsApp</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="assigned">Assigned</SelectItem>
                <SelectItem value="reserved">Reserved</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Numbers Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Number</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Provider</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Assigned Date</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredNumbers.map((num) => (
                <TableRow key={num.id}>
                  <TableCell className="font-medium">{num.number}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="gap-1">
                      {num.type === "voice" ? <Phone className="h-3 w-3" /> : <MessageSquare className="h-3 w-3" />}
                      {num.type}
                    </Badge>
                  </TableCell>
                  <TableCell>{num.provider}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        num.status === "available" ? "default" : num.status === "assigned" ? "secondary" : "outline"
                      }
                      className={
                        num.status === "available"
                          ? "bg-success/10 text-success border-success/20"
                          : num.status === "assigned"
                            ? "bg-primary/10 text-primary border-primary/20"
                            : ""
                      }
                    >
                      {num.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {num.hotel ? (
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        {num.hotel}
                      </div>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                  <TableCell>{num.assignedDate || "-"}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {num.status === "available" && <DropdownMenuItem>Assign to Hotel</DropdownMenuItem>}
                        {num.status === "assigned" && <DropdownMenuItem>Unassign</DropdownMenuItem>}
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
