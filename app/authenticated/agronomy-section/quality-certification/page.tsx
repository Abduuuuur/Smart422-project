"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Award,
  Clock,
  TrendingUp,
  FileText,
  Upload,
  Download,
  Eye,
  Filter,
  RefreshCw,
  ExternalLink,
  Save,
  Send,
  RotateCcw,
  Calendar,
  Building,
  CheckCircle,
  XCircle,
  AlertCircle,
  Info,
} from "lucide-react"

const breadcrumbItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Quality Certifications", href: "/dashboard/certifications" },
]

export default function QualityCertificationPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [filterYear, setFilterYear] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

  // Summary data
  const summaryData = [
    {
      title: "Certified Areas",
      value: "12",
      unit: "zones",
      icon: Award,
      trend: "+2",
      trendLabel: "this quarter",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    },
    {
      title: "Pending Reviews",
      value: "3",
      unit: "audits",
      icon: Clock,
      trend: "2 due",
      trendLabel: "this month",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
    },
    {
      title: "Success Rate",
      value: "94",
      unit: "%",
      icon: TrendingUp,
      trend: "+6%",
      trendLabel: "vs last year",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
  ]

  // Certifications data
  const certificationsData = [
    {
      id: 1,
      zone: "Main Course",
      certifyingBody: "ISO Environmental",
      date: "2024-01-15",
      expiryDate: "2025-01-15",
      status: "Valid",
      type: "Environmental Management",
    },
    {
      id: 2,
      zone: "Practice Area",
      certifyingBody: "Audubon International",
      date: "2023-11-20",
      expiryDate: "2024-11-20",
      status: "Expired",
      type: "Wildlife Sanctuary",
    },
    {
      id: 3,
      zone: "Clubhouse",
      certifyingBody: "Green Building Council",
      date: "2024-03-10",
      expiryDate: "2027-03-10",
      status: "Valid",
      type: "LEED Certification",
    },
    {
      id: 4,
      zone: "Water Features",
      certifyingBody: "Water Quality Board",
      date: "2024-02-01",
      expiryDate: "2025-02-01",
      status: "In Progress",
      type: "Water Management",
    },
    {
      id: 5,
      zone: "Maintenance Facility",
      certifyingBody: "Safety Standards Board",
      date: "2023-12-05",
      expiryDate: "2024-12-05",
      status: "Valid",
      type: "Safety Compliance",
    },
  ]

  // Audit reports data
  const auditReportsData = [
    {
      id: 1,
      date: "2024-01-10",
      auditor: "Green Certification Inc.",
      type: "Environmental Audit",
      status: "Completed",
      remarks: "All standards met, minor recommendations provided",
      fileName: "environmental_audit_2024.pdf",
    },
    {
      id: 2,
      date: "2023-12-15",
      auditor: "Safety Compliance Corp.",
      type: "Safety Audit",
      status: "Completed",
      remarks: "Excellent safety protocols, certification renewed",
      fileName: "safety_audit_2023.pdf",
    },
    {
      id: 3,
      date: "2023-11-20",
      auditor: "Audubon International",
      type: "Wildlife Assessment",
      status: "In Review",
      remarks: "Pending final documentation review",
      fileName: "wildlife_assessment_2023.pdf",
    },
    {
      id: 4,
      date: "2023-10-05",
      auditor: "Water Quality Experts",
      type: "Water Management",
      status: "Completed",
      remarks: "Water conservation measures implemented successfully",
      fileName: "water_audit_2023.pdf",
    },
  ]

  // Standards data
  const standardsData = [
    {
      id: 1,
      name: "ISO 14001 Environmental Management",
      description: "International standard for environmental management systems",
      link: "https://iso.org/iso-14001",
      downloadUrl: "iso_14001_guidelines.pdf",
    },
    {
      id: 2,
      name: "Audubon Cooperative Sanctuary Program",
      description: "Environmental certification for golf courses",
      link: "https://auduboninternational.org",
      downloadUrl: "audubon_guidelines.pdf",
    },
    {
      id: 3,
      name: "LEED Green Building Standards",
      description: "Leadership in Energy and Environmental Design certification",
      link: "https://usgbc.org/leed",
      downloadUrl: "leed_standards.pdf",
    },
    {
      id: 4,
      name: "GEO Certified Golf Course",
      description: "Golf Environment Organization sustainability certification",
      link: "https://golfenvironment.org",
      downloadUrl: "geo_certification_guide.pdf",
    },
  ]

  // History data
  const historyData = [
    {
      id: 1,
      zone: "Main Course",
      certification: "ISO 14001",
      date: "2024-01-15",
      action: "Renewed",
      previousStatus: "Expired",
      newStatus: "Valid",
      notes: "Successfully renewed for 3 years",
    },
    {
      id: 2,
      zone: "Practice Area",
      certification: "Audubon Sanctuary",
      date: "2023-11-20",
      action: "Expired",
      previousStatus: "Valid",
      newStatus: "Expired",
      notes: "Renewal application in progress",
    },
    {
      id: 3,
      zone: "Clubhouse",
      certification: "LEED Gold",
      date: "2024-03-10",
      action: "Achieved",
      previousStatus: "In Progress",
      newStatus: "Valid",
      notes: "First-time certification achieved",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "valid":
      case "completed":
        return "bg-green-100 text-green-700 border-green-200"
      case "expired":
        return "bg-red-100 text-red-700 border-red-200"
      case "in progress":
      case "in review":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "valid":
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "expired":
        return <XCircle className="h-4 w-4 text-red-600" />
      case "in progress":
      case "in review":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      default:
        return <Info className="h-4 w-4 text-gray-600" />
    }
  }

  const filteredCertifications = certificationsData.filter((cert) => {
    const yearMatch = filterYear === "all" || new Date(cert.date).getFullYear().toString() === filterYear
    const statusMatch = filterStatus === "all" || cert.status.toLowerCase() === filterStatus.toLowerCase()
    return yearMatch && statusMatch
  })

  return (
    <div className="p-6 space-y-6">
      {/* Breadcrumbs */}
      
      {/* Page Header */}
      
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
         <Award className="w-6 h-6 text-green-600"/>
         Quality Certifications
        </h1>
        <p className="text-gray-600 mt-1">Manage and track your golf course quality certifications and compliance</p>
    </div>


      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {summaryData.map((item, index) => {
          const IconComponent = item.icon
          return (
            <Card
              key={index}
              className={`hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${item.borderColor} border-2`}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">{item.title}</CardTitle>
                <div className={`p-2 rounded-lg ${item.bgColor}`}>
                  <IconComponent className={`h-5 w-5 ${item.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline space-x-1">
                  <div className="text-3xl font-bold text-gray-900">{item.value}</div>
                  {item.unit && <div className="text-lg text-gray-500">{item.unit}</div>}
                </div>
                <div className="flex items-center mt-2 space-x-1">
                  <TrendingUp className="h-3 w-3 text-green-500" />
                  <span className="text-sm font-medium text-green-600">{item.trend}</span>
                  <span className="text-sm text-gray-500">{item.trendLabel}</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Main Content */}
      <Card className="hover:shadow-md transition-shadow duration-200">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-lg font-semibold">Certification Management</CardTitle>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <Award className="h-4 w-4" />
                <span className="hidden sm:inline">Overview</span>
              </TabsTrigger>
              <TabsTrigger value="audits" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                <span className="hidden sm:inline">Audits</span>
              </TabsTrigger>
              <TabsTrigger value="request" className="flex items-center gap-2">
                <Send className="h-4 w-4" />
                <span className="hidden sm:inline">Request</span>
              </TabsTrigger>
              <TabsTrigger value="standards" className="flex items-center gap-2">
                <Building className="h-4 w-4" />
                <span className="hidden sm:inline">Standards</span>
              </TabsTrigger>
              <TabsTrigger value="history" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span className="hidden sm:inline">History</span>
              </TabsTrigger>
            </TabsList>

            {/* Certifications Overview Tab */}
            <TabsContent value="overview" className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <Select value={filterYear} onValueChange={setFilterYear}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Filter by year" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Years</SelectItem>
                    <SelectItem value="2024">2024</SelectItem>
                    <SelectItem value="2023">2023</SelectItem>
                    <SelectItem value="2022">2022</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="valid">Valid</SelectItem>
                    <SelectItem value="expired">Expired</SelectItem>
                    <SelectItem value="in progress">In Progress</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Zone</TableHead>
                      <TableHead>Certification Type</TableHead>
                      <TableHead>Certifying Body</TableHead>
                      <TableHead>Issue Date</TableHead>
                      <TableHead>Expiry Date</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCertifications.map((cert) => (
                      <TableRow key={cert.id} className="hover:bg-gray-50 transition-colors">
                        <TableCell className="font-medium">{cert.zone}</TableCell>
                        <TableCell>{cert.type}</TableCell>
                        <TableCell>{cert.certifyingBody}</TableCell>
                        <TableCell>{new Date(cert.date).toLocaleDateString()}</TableCell>
                        <TableCell>{new Date(cert.expiryDate).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(cert.status)}
                            <Badge variant="secondary" className={getStatusColor(cert.status)}>
                              {cert.status}
                            </Badge>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            {/* Audit Reports Tab */}
            <TabsContent value="audits" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Audit Reports</h3>
                <Button className="bg-green-600 hover:bg-green-700">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Report
                </Button>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Auditor</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Remarks</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {auditReportsData.map((audit) => (
                      <TableRow key={audit.id} className="hover:bg-gray-50 transition-colors">
                        <TableCell>{new Date(audit.date).toLocaleDateString()}</TableCell>
                        <TableCell className="font-medium">{audit.auditor}</TableCell>
                        <TableCell>{audit.type}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(audit.status)}
                            <Badge variant="secondary" className={getStatusColor(audit.status)}>
                              {audit.status}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-xs truncate">{audit.remarks}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            {/* New Certification Request Tab */}
            <TabsContent value="request" className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-4">New Certification Request</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="zone">Golf Zone</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select zone" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="main-course">Main Course</SelectItem>
                          <SelectItem value="practice-area">Practice Area</SelectItem>
                          <SelectItem value="clubhouse">Clubhouse</SelectItem>
                          <SelectItem value="maintenance">Maintenance Facility</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="cert-type">Certification Type</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select certification type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="iso-14001">ISO 14001 Environmental</SelectItem>
                          <SelectItem value="audubon">Audubon Sanctuary</SelectItem>
                          <SelectItem value="leed">LEED Green Building</SelectItem>
                          <SelectItem value="geo">GEO Certified</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="certifying-body">Certifying Body</Label>
                      <Input placeholder="Enter certifying organization" />
                    </div>

                    <div>
                      <Label htmlFor="target-date">Target Completion Date</Label>
                      <Input type="date" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="goals">Certification Goals</Label>
                      <Textarea
                        placeholder="Describe the goals and objectives for this certification..."
                        className="min-h-32"
                      />
                    </div>

                    <div>
                      <Label htmlFor="requirements">Special Requirements</Label>
                      <Textarea placeholder="List any special requirements or considerations..." className="min-h-32" />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-4 mt-6">
                  <Button variant="outline">
                    <Save className="h-4 w-4 mr-2" />
                    Save Draft
                  </Button>
                  <Button variant="outline">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reset
                  </Button>
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Send className="h-4 w-4 mr-2" />
                    Submit Request
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Standards & Guidelines Tab */}
            <TabsContent value="standards" className="space-y-4">
              <div>
                <h3 className="text-lg font-medium mb-4">Standards & Guidelines</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {standardsData.map((standard) => (
                    <Card key={standard.id} className="hover:shadow-md transition-shadow duration-200">
                      <CardHeader>
                        <CardTitle className="text-base flex items-center">
                          <Building className="h-5 w-5 mr-2 text-green-600" />
                          {standard.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-sm text-gray-600">{standard.description}</p>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Visit Website
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            <Download className="h-4 w-4 mr-2" />
                            Download Guide
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* History & Analytics Tab */}
            <TabsContent value="history" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Certification History</h3>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export Data
                </Button>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Zone</TableHead>
                      <TableHead>Certification</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Status Change</TableHead>
                      <TableHead>Notes</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {historyData.map((item) => (
                      <TableRow key={item.id} className="hover:bg-gray-50 transition-colors">
                        <TableCell>{new Date(item.date).toLocaleDateString()}</TableCell>
                        <TableCell className="font-medium">{item.zone}</TableCell>
                        <TableCell>{item.certification}</TableCell>
                        <TableCell>
                          <Badge
                            variant="secondary"
                            className={
                              item.action === "Renewed" || item.action === "Achieved"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }
                          >
                            {item.action}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="text-xs">
                              {item.previousStatus}
                            </Badge>
                            <span>→</span>
                            <Badge variant="outline" className="text-xs">
                              {item.newStatus}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-xs truncate">{item.notes}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Placeholder for charts */}
              <div className="mt-6">
                <h4 className="text-md font-medium mb-4">Certification Analytics</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="p-6">
                    <div className="h-48 bg-gradient-to-br from-green-50 to-green-100 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Certification Success Rate Chart</p>
                      </div>
                    </div>
                  </Card>
                  <Card className="p-6">
                    <div className="h-48 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <Calendar className="h-12 w-12 text-blue-600 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Certification Timeline Chart</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
