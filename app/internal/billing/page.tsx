"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Download, IndianRupee, TrendingUp, CreditCard, Building2 } from "lucide-react"

const billingData = [
  {
    id: "1",
    hotel: "Taj Palace Delhi",
    plan: "Growth",
    monthlyFee: 9999,
    usage: 12500,
    credits: 1500,
    usedCredits: 1200,
    status: "active",
    lastPayment: "2024-03-01",
  },
  {
    id: "2",
    hotel: "Oberoi Mumbai",
    plan: "Enterprise",
    monthlyFee: 24999,
    usage: 45000,
    credits: 5000,
    usedCredits: 3800,
    status: "active",
    lastPayment: "2024-03-01",
  },
  {
    id: "3",
    hotel: "Leela Goa",
    plan: "Starter",
    monthlyFee: 4999,
    usage: 3500,
    credits: 500,
    usedCredits: 450,
    status: "active",
    lastPayment: "2024-03-01",
  },
  {
    id: "4",
    hotel: "ITC Maurya",
    plan: "Growth",
    monthlyFee: 9999,
    usage: 8900,
    credits: 1500,
    usedCredits: 890,
    status: "active",
    lastPayment: "2024-03-01",
  },
  {
    id: "5",
    hotel: "Park Hyatt",
    plan: "Enterprise",
    monthlyFee: 24999,
    usage: 52000,
    credits: 5000,
    usedCredits: 4200,
    status: "overdue",
    lastPayment: "2024-02-01",
  },
]

const invoices = [
  { id: "INV-2024-0156", hotel: "Taj Palace Delhi", amount: 22500, date: "2024-03-01", status: "paid" },
  { id: "INV-2024-0157", hotel: "Oberoi Mumbai", amount: 69999, date: "2024-03-01", status: "paid" },
  { id: "INV-2024-0158", hotel: "Leela Goa", amount: 8500, date: "2024-03-01", status: "paid" },
  { id: "INV-2024-0159", hotel: "Park Hyatt", amount: 77000, date: "2024-03-01", status: "pending" },
  { id: "INV-2024-0160", hotel: "ITC Maurya", amount: 18900, date: "2024-03-01", status: "paid" },
]

export default function InternalBillingPage() {
  const [search, setSearch] = useState("")
  const [planFilter, setPlanFilter] = useState("all")

  const stats = {
    totalMrr: billingData.reduce((sum, b) => sum + b.monthlyFee, 0),
    totalUsage: billingData.reduce((sum, b) => sum + b.usage, 0),
    activeHotels: billingData.filter((b) => b.status === "active").length,
    overdueCount: billingData.filter((b) => b.status === "overdue").length,
  }

  const filteredBilling = billingData.filter((b) => {
    const matchesSearch = b.hotel.toLowerCase().includes(search.toLowerCase())
    const matchesPlan = planFilter === "all" || b.plan.toLowerCase() === planFilter
    return matchesSearch && matchesPlan
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Billing Overview</h1>
          <p className="text-muted-foreground">Platform-wide billing and revenue management</p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <IndianRupee className="h-5 w-5 text-success" />
              <span className="text-2xl font-bold">₹{stats.totalMrr.toLocaleString()}</span>
            </div>
            <p className="text-xs text-muted-foreground">Monthly Recurring Revenue</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">₹{stats.totalUsage.toLocaleString()}</span>
            </div>
            <p className="text-xs text-muted-foreground">Total Usage Revenue</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">{stats.activeHotels}</span>
            </div>
            <p className="text-xs text-muted-foreground">Active Subscriptions</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-warning" />
              <span className="text-2xl font-bold text-warning">{stats.overdueCount}</span>
            </div>
            <p className="text-xs text-muted-foreground">Overdue Payments</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="subscriptions">
        <TabsList>
          <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="usage">Usage Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="subscriptions" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search hotels..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={planFilter} onValueChange={setPlanFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Plan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Plans</SelectItem>
                    <SelectItem value="starter">Starter</SelectItem>
                    <SelectItem value="growth">Growth</SelectItem>
                    <SelectItem value="enterprise">Enterprise</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Hotel</TableHead>
                    <TableHead>Plan</TableHead>
                    <TableHead>Monthly Fee</TableHead>
                    <TableHead>Usage</TableHead>
                    <TableHead>Credits</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Payment</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBilling.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.hotel}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.plan}</Badge>
                      </TableCell>
                      <TableCell>₹{item.monthlyFee.toLocaleString()}</TableCell>
                      <TableCell>₹{item.usage.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-20 rounded-full bg-muted overflow-hidden">
                            <div
                              className="h-full bg-primary"
                              style={{ width: `${(item.usedCredits / item.credits) * 100}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {item.usedCredits}/{item.credits}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            item.status === "active"
                              ? "bg-success/10 text-success border-success/20"
                              : "bg-warning/10 text-warning border-warning/20"
                          }
                        >
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{item.lastPayment}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="invoices" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice ID</TableHead>
                    <TableHead>Hotel</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-medium">{invoice.id}</TableCell>
                      <TableCell>{invoice.hotel}</TableCell>
                      <TableCell>₹{invoice.amount.toLocaleString()}</TableCell>
                      <TableCell>{invoice.date}</TableCell>
                      <TableCell>
                        <Badge
                          className={
                            invoice.status === "paid"
                              ? "bg-success/10 text-success border-success/20"
                              : "bg-warning/10 text-warning border-warning/20"
                          }
                        >
                          {invoice.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="usage" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Usage Analytics</CardTitle>
              <CardDescription>Platform-wide usage metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-lg border border-border p-4">
                  <p className="text-sm text-muted-foreground">Total Voice Minutes</p>
                  <p className="text-2xl font-bold">45,230</p>
                  <p className="text-xs text-success">+12% from last month</p>
                </div>
                <div className="rounded-lg border border-border p-4">
                  <p className="text-sm text-muted-foreground">Total WhatsApp Messages</p>
                  <p className="text-2xl font-bold">128,450</p>
                  <p className="text-xs text-success">+8% from last month</p>
                </div>
                <div className="rounded-lg border border-border p-4">
                  <p className="text-sm text-muted-foreground">Avg Cost per Hotel</p>
                  <p className="text-2xl font-bold">₹15,980</p>
                  <p className="text-xs text-muted-foreground">Across all plans</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
