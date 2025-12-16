"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Search, Download, RefreshCw, AlertTriangle, CheckCircle, XCircle, Info } from "lucide-react"

const logs = [
  {
    id: "1",
    timestamp: "2024-03-15 14:32:15",
    level: "info",
    service: "Voice AI",
    hotel: "Taj Palace Delhi",
    message: "Call completed successfully",
    duration: "2m 34s",
  },
  {
    id: "2",
    timestamp: "2024-03-15 14:30:22",
    level: "warning",
    service: "WhatsApp",
    hotel: "Oberoi Mumbai",
    message: "Message delivery delayed",
    duration: "-",
  },
  {
    id: "3",
    timestamp: "2024-03-15 14:28:10",
    level: "error",
    service: "Voice AI",
    hotel: "Leela Goa",
    message: "Call failed: Network timeout",
    duration: "0m 15s",
  },
  {
    id: "4",
    timestamp: "2024-03-15 14:25:45",
    level: "info",
    service: "Booking",
    hotel: "ITC Maurya",
    message: "New booking created via AI",
    duration: "-",
  },
  {
    id: "5",
    timestamp: "2024-03-15 14:22:30",
    level: "info",
    service: "WhatsApp",
    hotel: "Park Hyatt",
    message: "Conversation ended",
    duration: "5m 12s",
  },
  {
    id: "6",
    timestamp: "2024-03-15 14:20:18",
    level: "warning",
    service: "Voice AI",
    hotel: "Taj Palace Delhi",
    message: "Low confidence response",
    duration: "1m 45s",
  },
  {
    id: "7",
    timestamp: "2024-03-15 14:18:05",
    level: "info",
    service: "System",
    hotel: "-",
    message: "Scheduled backup completed",
    duration: "-",
  },
  {
    id: "8",
    timestamp: "2024-03-15 14:15:33",
    level: "error",
    service: "Payment",
    hotel: "Oberoi Mumbai",
    message: "Payment processing failed",
    duration: "-",
  },
]

const getLevelIcon = (level: string) => {
  switch (level) {
    case "info":
      return <Info className="h-4 w-4 text-primary" />
    case "warning":
      return <AlertTriangle className="h-4 w-4 text-warning" />
    case "error":
      return <XCircle className="h-4 w-4 text-destructive" />
    case "success":
      return <CheckCircle className="h-4 w-4 text-success" />
    default:
      return <Info className="h-4 w-4" />
  }
}

export default function LogsPage() {
  const [search, setSearch] = useState("")
  const [levelFilter, setLevelFilter] = useState("all")
  const [serviceFilter, setServiceFilter] = useState("all")
  const [selectedLog, setSelectedLog] = useState<(typeof logs)[0] | null>(null)

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.message.toLowerCase().includes(search.toLowerCase()) || log.hotel.toLowerCase().includes(search.toLowerCase())
    const matchesLevel = levelFilter === "all" || log.level === levelFilter
    const matchesService = serviceFilter === "all" || log.service.toLowerCase().includes(serviceFilter.toLowerCase())
    return matchesSearch && matchesLevel && matchesService
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">System Logs</h1>
          <p className="text-muted-foreground">Monitor platform activity and debug issues</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon">
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Info className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">{logs.filter((l) => l.level === "info").length}</span>
            </div>
            <p className="text-xs text-muted-foreground">Info Logs</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              <span className="text-2xl font-bold">{logs.filter((l) => l.level === "warning").length}</span>
            </div>
            <p className="text-xs text-muted-foreground">Warnings</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <XCircle className="h-5 w-5 text-destructive" />
              <span className="text-2xl font-bold">{logs.filter((l) => l.level === "error").length}</span>
            </div>
            <p className="text-xs text-muted-foreground">Errors</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{logs.length}</div>
            <p className="text-xs text-muted-foreground">Total Logs (Last 24h)</p>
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
                placeholder="Search logs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={levelFilter} onValueChange={setLevelFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="info">Info</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="error">Error</SelectItem>
              </SelectContent>
            </Select>
            <Select value={serviceFilter} onValueChange={setServiceFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Services</SelectItem>
                <SelectItem value="voice">Voice AI</SelectItem>
                <SelectItem value="whatsapp">WhatsApp</SelectItem>
                <SelectItem value="booking">Booking</SelectItem>
                <SelectItem value="payment">Payment</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Logs Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[180px]">Timestamp</TableHead>
                <TableHead className="w-[100px]">Level</TableHead>
                <TableHead className="w-[120px]">Service</TableHead>
                <TableHead>Hotel</TableHead>
                <TableHead>Message</TableHead>
                <TableHead className="w-[100px]">Duration</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.map((log) => (
                <TableRow key={log.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelectedLog(log)}>
                  <TableCell className="font-mono text-sm">{log.timestamp}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getLevelIcon(log.level)}
                      <Badge
                        variant="outline"
                        className={
                          log.level === "error"
                            ? "border-destructive/30 text-destructive"
                            : log.level === "warning"
                              ? "border-warning/30 text-warning"
                              : "border-primary/30 text-primary"
                        }
                      >
                        {log.level}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>{log.service}</TableCell>
                  <TableCell>{log.hotel}</TableCell>
                  <TableCell className="max-w-[300px] truncate">{log.message}</TableCell>
                  <TableCell>{log.duration}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Log Detail Dialog */}
      <Dialog open={!!selectedLog} onOpenChange={() => setSelectedLog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Log Details</DialogTitle>
          </DialogHeader>
          {selectedLog && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Timestamp</p>
                  <p className="font-mono">{selectedLog.timestamp}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Level</p>
                  <Badge
                    variant="outline"
                    className={
                      selectedLog.level === "error"
                        ? "border-destructive/30 text-destructive"
                        : selectedLog.level === "warning"
                          ? "border-warning/30 text-warning"
                          : "border-primary/30 text-primary"
                    }
                  >
                    {selectedLog.level}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Service</p>
                  <p>{selectedLog.service}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Hotel</p>
                  <p>{selectedLog.hotel}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Message</p>
                <p className="mt-1 rounded bg-muted p-3 font-mono text-sm">{selectedLog.message}</p>
              </div>
              {selectedLog.duration !== "-" && (
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p>{selectedLog.duration}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
