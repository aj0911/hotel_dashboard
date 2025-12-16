"use client"

import { useState } from "react"
import { HotelAdminHeader } from "@/components/hotel-admin/header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, Upload, FileText, CheckCircle2 } from "lucide-react"

export default function ImportExportPage() {
  const [activeTab, setActiveTab] = useState("import")
  const [importStep, setImportStep] = useState(1)
  const [importComplete, setImportComplete] = useState(false)

  return (
    <div className="min-h-screen">
      <HotelAdminHeader title="IMPORT / EXPORT" />

      <div className="p-6">
        <Card>
          <CardContent className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid grid-cols-2 w-64 mb-6">
                <TabsTrigger value="import">
                  <Upload size={16} className="mr-2" />
                  Import
                </TabsTrigger>
                <TabsTrigger value="export">
                  <Download size={16} className="mr-2" />
                  Export
                </TabsTrigger>
              </TabsList>

              {/* Import Tab */}
              <TabsContent value="import" className="space-y-6">
                <h2 className="text-lg font-semibold">IMPORT BOOKINGS</h2>

                {/* Step 1: Download Template */}
                <Card className="p-4">
                  <h3 className="font-medium mb-2">Step 1: Download Template</h3>
                  <p className="text-sm text-muted-foreground mb-4">Download our CSV template with required columns.</p>
                  <Button variant="outline">
                    <Download size={16} className="mr-2" />
                    Download CSV Template
                  </Button>
                </Card>

                {/* Step 2: Upload File */}
                <Card className="p-4">
                  <h3 className="font-medium mb-2">Step 2: Upload Your File</h3>
                  <div className="border-2 border-dashed rounded-lg p-8 text-center">
                    <FileText size={40} className="mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground mb-2">Drag & drop your CSV file</p>
                    <p className="text-sm text-muted-foreground mb-4">or click to browse</p>
                    <Button variant="outline">Browse Files</Button>
                  </div>
                </Card>

                {/* Step 3: Import Options */}
                <Card className="p-4">
                  <h3 className="font-medium mb-4">Step 3: Import Options</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Checkbox id="skipDuplicates" defaultChecked />
                      <label htmlFor="skipDuplicates" className="text-sm">
                        Skip duplicate bookings (match by phone + dates)
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="updateExisting" />
                      <label htmlFor="updateExisting" className="text-sm">
                        Update existing bookings if found
                      </label>
                    </div>
                  </div>
                </Card>

                <Button disabled>
                  <Upload size={16} className="mr-2" />
                  Start Import
                </Button>

                {/* Import Complete State */}
                {importComplete && (
                  <Card className="p-4 bg-emerald-50 border-emerald-200">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="text-emerald-600" size={24} />
                      <div>
                        <h3 className="font-medium text-emerald-800">Import Complete!</h3>
                        <p className="text-sm text-emerald-600">
                          Successfully imported 45 bookings. 3 duplicates skipped.
                        </p>
                      </div>
                    </div>
                  </Card>
                )}
              </TabsContent>

              {/* Export Tab */}
              <TabsContent value="export" className="space-y-6">
                <h2 className="text-lg font-semibold">EXPORT DATA</h2>

                <Card className="p-4">
                  <h3 className="font-medium mb-4">Export Options</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Data Type</label>
                      <Select defaultValue="bookings">
                        <SelectTrigger className="w-64">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bookings">Bookings</SelectItem>
                          <SelectItem value="leads">Leads</SelectItem>
                          <SelectItem value="voice-calls">Voice Calls</SelectItem>
                          <SelectItem value="whatsapp">WhatsApp Chats</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Date Range</label>
                      <Select defaultValue="this-month">
                        <SelectTrigger className="w-64">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="today">Today</SelectItem>
                          <SelectItem value="this-week">This Week</SelectItem>
                          <SelectItem value="this-month">This Month</SelectItem>
                          <SelectItem value="last-month">Last Month</SelectItem>
                          <SelectItem value="all">All Time</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Format</label>
                      <Select defaultValue="csv">
                        <SelectTrigger className="w-64">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="csv">CSV</SelectItem>
                          <SelectItem value="xlsx">Excel (XLSX)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </Card>

                <Button>
                  <Download size={16} className="mr-2" />
                  Export Data
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
