"use client"

import { useState } from "react"
import Link from "next/link"
import { Award, ChevronRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  FileText,
  DollarSign,
  Droplets,
  BarChart3,
  Target,
  Calendar,
  MapPin,
  Building,
  Download,
  Eye,
  Edit,
  Trash2,
  Filter,
  RefreshCw,
  Loader2,
  Printer,
  TrendingUp,
  Clock,
  CheckCircle,
  Leaf,
  Thermometer,
  Ruler,
  Users,
  Percent,
  CreditCard,
  Receipt,
  BarChart,
  PieChart,
  LineChart,
} from "lucide-react"

const breadcrumbItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Generate Reports", href: "/dashboard/reports" },
]

export default function GenerateReportsPage() {
  const [selectedReport, setSelectedReport] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedReport, setGeneratedReport] = useState<any>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  // Summary data
  const summaryData = [
    {
      title: "Reports Generated",
      value: "47",
      unit: "this month",
      icon: FileText,
      trend: "+12",
      trendLabel: "vs last month",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      title: "Most Requested",
      value: "Financial",
      unit: "report type",
      icon: TrendingUp,
      trend: "35%",
      trendLabel: "of all reports",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    },
    {
      title: "Avg Generation Time",
      value: "2.3",
      unit: "minutes",
      icon: Clock,
      trend: "-0.5min",
      trendLabel: "improvement",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
    },
  ]

  // Report types
  const reportTypes = [
    {
      id: "technique",
      name: "Technique Report",
      description: "Course maintenance techniques and performance analysis",
      icon: Target,
      color: "bg-green-50 hover:bg-green-100 border-green-200",
      iconColor: "text-green-600",
    },
    {
      id: "financial",
      name: "Financial Report",
      description: "Revenue, expenses, and budget analysis",
      icon: DollarSign,
      color: "bg-blue-50 hover:bg-blue-100 border-blue-200",
      iconColor: "text-blue-600",
    },
    {
      id: "ferti",
      name: "Ferti Report",
      description: "Fertilizer usage, costs, and effectiveness tracking",
      icon: Leaf,
      color: "bg-amber-50 hover:bg-amber-100 border-amber-200",
      iconColor: "text-amber-600",
    },
    {
      id: "irrigation",
      name: "Irrigation Report",
      description: "Water usage, irrigation schedules, and efficiency metrics",
      icon: Droplets,
      color: "bg-cyan-50 hover:bg-cyan-100 border-cyan-200",
      iconColor: "text-cyan-600",
    },
    {
      id: "utilisation",
      name: "Course Utilisation Report",
      description: "Course usage patterns, peak times, and capacity analysis",
      icon: BarChart3,
      color: "bg-purple-50 hover:bg-purple-100 border-purple-200",
      iconColor: "text-purple-600",
    },
  ]

  // Recent reports data
  const recentReports = [
    {
      id: 1,
      type: "Financial Report",
      dateGenerated: "2024-01-15",
      dateRange: "Dec 2023",
      area: "Entire Course",
      format: "PDF",
      status: "Completed",
      size: "2.4 MB",
    },
    {
      id: 2,
      type: "Irrigation Report",
      dateGenerated: "2024-01-14",
      dateRange: "Jan 1-14, 2024",
      area: "Main Course",
      format: "Excel",
      status: "Completed",
      size: "1.8 MB",
    },
    {
      id: 3,
      type: "Technique Report",
      dateGenerated: "2024-01-12",
      dateRange: "Q4 2023",
      area: "Practice Area",
      format: "PDF",
      status: "Completed",
      size: "3.2 MB",
    },
    {
      id: 4,
      type: "Course Utilisation Report",
      dateGenerated: "2024-01-10",
      dateRange: "Dec 2023",
      area: "Entire Course",
      format: "Excel",
      status: "Completed",
      size: "1.5 MB",
    },
    {
      id: 5,
      type: "Ferti Report",
      dateGenerated: "2024-01-08",
      dateRange: "Nov-Dec 2023",
      area: "Greens Only",
      format: "PDF",
      status: "Completed",
      size: "2.1 MB",
    },
  ]

  const handleReportSelect = (reportId: string) => {
    setSelectedReport(reportId)
    setIsDialogOpen(true)
  }

  const handleGenerateReport = async () => {
    setIsGenerating(true)
    // Simulate report generation
    setTimeout(() => {
      setIsGenerating(false)
      setGeneratedReport({
        id: Date.now(),
        type: reportTypes.find((r) => r.id === selectedReport)?.name,
        dateGenerated: new Date().toISOString().split("T")[0],
        status: "Completed",
        size: "2.1 MB",
      })
      setIsDialogOpen(false)
    }, 3000)
  }

  const getSelectedReportInfo = () => {
    return reportTypes.find((r) => r.id === selectedReport)
  }

  // Render the appropriate form based on the selected report type
  const renderReportForm = () => {
    switch (selectedReport) {
      case "technique":
        return <TechniqueReportForm />
      case "financial":
        return <FinancialReportForm />
      case "ferti":
        return <FertiReportForm />
      case "irrigation":
        return <IrrigationReportForm />
      case "utilisation":
        return <UtilisationReportForm />
      default:
        return null
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Breadcrumbs */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
         <Award className="w-6 h-6 text-green-600"/>
         Generate Reports
        </h1>
        <p className="text-gray-600 mt-1">Create comprehensive reports for your golf course operations and analysis</p>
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

      {/* Report Selection */}
      <Card className="hover:shadow-md transition-shadow duration-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center">
            <Printer className="h-5 w-5 mr-2 text-green-600" />
            Select Report Type
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reportTypes.map((report) => {
              const IconComponent = report.icon
              return (
                <Card
                  key={report.id}
                  className={`cursor-pointer transition-all duration-300 border-2 ${report.color} hover:shadow-md hover:scale-102`}
                  onClick={() => handleReportSelect(report.id)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-white">
                        <IconComponent className={`h-6 w-6 ${report.iconColor}`} />
                      </div>
                      <div>
                        <CardTitle className="text-base">{report.name}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm text-gray-600">{report.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Report Configuration Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              {getSelectedReportInfo()?.icon && (
                <span className="mr-2">
                  {selectedReport === "technique" && <Target className="h-5 w-5 text-green-600" />}
                  {selectedReport === "financial" && <DollarSign className="h-5 w-5 text-blue-600" />}
                  {selectedReport === "ferti" && <Leaf className="h-5 w-5 text-amber-600" />}
                  {selectedReport === "irrigation" && <Droplets className="h-5 w-5 text-cyan-600" />}
                  {selectedReport === "utilisation" && <BarChart3 className="h-5 w-5 text-purple-600" />}
                </span>
              )}
              {getSelectedReportInfo()?.name}
            </DialogTitle>
            <DialogDescription>
              Configure the parameters for your {getSelectedReportInfo()?.name.toLowerCase()}
            </DialogDescription>
          </DialogHeader>

          {renderReportForm()}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button className="bg-green-600 hover:bg-green-700" onClick={handleGenerateReport} disabled={isGenerating}>
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Printer className="h-4 w-4 mr-2" />
                  Generate Report
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Generated Report Preview */}
      {generatedReport && (
        <Card className="hover:shadow-md transition-shadow duration-200 border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center text-green-700">
              <CheckCircle className="h-5 w-5 mr-2" />
              Report Generated Successfully
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
              <div>
                <h3 className="font-medium text-gray-900">{generatedReport.type}</h3>
                <p className="text-sm text-gray-600">
                  Generated on {new Date(generatedReport.dateGenerated).toLocaleDateString()} • {generatedReport.size}
                </p>
              </div>
              <div className="flex space-x-2">
                <Button size="sm" variant="outline">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Reports */}
      <Card className="hover:shadow-md transition-shadow duration-200">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-lg font-semibold">Recent Reports</CardTitle>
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
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Report Type</TableHead>
                  <TableHead>Date Generated</TableHead>
                  <TableHead>Date Range</TableHead>
                  <TableHead>Area</TableHead>
                  <TableHead>Format</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentReports.map((report) => (
                  <TableRow key={report.id} className="hover:bg-gray-50 transition-colors">
                    <TableCell className="font-medium">{report.type}</TableCell>
                    <TableCell>{new Date(report.dateGenerated).toLocaleDateString()}</TableCell>
                    <TableCell>{report.dateRange}</TableCell>
                    <TableCell>{report.area}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs">
                        {report.format}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-green-100 text-green-700">
                        {report.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Technique Report Form Component
function TechniqueReportForm() {
  return (
    <div className="space-y-6 py-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="dateRange" className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Date Range
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="last-week">Last Week</SelectItem>
                <SelectItem value="last-month">Last Month</SelectItem>
                <SelectItem value="last-quarter">Last Quarter</SelectItem>
                <SelectItem value="last-year">Last Year</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="courseArea" className="flex items-center">
              <MapPin className="h-4 w-4 mr-2" />
              Course Area
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select area" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Areas</SelectItem>
                <SelectItem value="greens">Greens</SelectItem>
                <SelectItem value="fairways">Fairways</SelectItem>
                <SelectItem value="tees">Tees</SelectItem>
                <SelectItem value="rough">Rough</SelectItem>
                <SelectItem value="bunkers">Bunkers</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="maintenanceType" className="flex items-center">
              <Target className="h-4 w-4 mr-2" />
              Maintenance Type
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="mowing">Mowing</SelectItem>
                <SelectItem value="aeration">Aeration</SelectItem>
                <SelectItem value="topdressing">Topdressing</SelectItem>
                <SelectItem value="overseeding">Overseeding</SelectItem>
                <SelectItem value="pest-control">Pest Control</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label className="flex items-center mb-2">
              <Thermometer className="h-4 w-4 mr-2" />
              Include Metrics
            </Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-quality" />
                <Label htmlFor="metrics-quality" className="text-sm">
                  Quality Scores
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-efficiency" />
                <Label htmlFor="metrics-efficiency" className="text-sm">
                  Efficiency Metrics
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-equipment" />
                <Label htmlFor="metrics-equipment" className="text-sm">
                  Equipment Usage
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-labor" />
                <Label htmlFor="metrics-labor" className="text-sm">
                  Labor Hours
                </Label>
              </div>
            </div>
          </div>

          <div>
            <Label className="flex items-center mb-2">
              <BarChart className="h-4 w-4 mr-2" />
              Include Charts
            </Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="chart-quality-trends" />
                <Label htmlFor="chart-quality-trends" className="text-sm">
                  Quality Trends
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="chart-maintenance-frequency" />
                <Label htmlFor="chart-maintenance-frequency" className="text-sm">
                  Maintenance Frequency
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="chart-comparison" />
                <Label htmlFor="chart-comparison" className="text-sm">
                  Year-over-Year Comparison
                </Label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor="notes" className="flex items-center">
          <FileText className="h-4 w-4 mr-2" />
          Additional Notes
        </Label>
        <Textarea id="notes" placeholder="Enter any specific notes or requirements for this report..." />
      </div>

      <div className="flex items-center space-x-2">
        <Label className="flex items-center">Export Format:</Label>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Checkbox id="format-pdf" />
            <Label htmlFor="format-pdf" className="text-sm">
              PDF
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="format-excel" />
            <Label htmlFor="format-excel" className="text-sm">
              Excel
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="format-csv" />
            <Label htmlFor="format-csv" className="text-sm">
              CSV
            </Label>
          </div>
        </div>
      </div>
    </div>
  )
}

// Financial Report Form Component
function FinancialReportForm() {
  return (
    <div className="space-y-6 py-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="financialPeriod" className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Financial Period
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current-month">Current Month</SelectItem>
                <SelectItem value="previous-month">Previous Month</SelectItem>
                <SelectItem value="current-quarter">Current Quarter</SelectItem>
                <SelectItem value="previous-quarter">Previous Quarter</SelectItem>
                <SelectItem value="ytd">Year to Date</SelectItem>
                <SelectItem value="previous-year">Previous Year</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="department" className="flex items-center">
              <Building className="h-4 w-4 mr-2" />
              Department
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="pro-shop">Pro Shop</SelectItem>
                <SelectItem value="food-beverage">Food & Beverage</SelectItem>
                <SelectItem value="administration">Administration</SelectItem>
                <SelectItem value="events">Events</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="reportType" className="flex items-center">
              <DollarSign className="h-4 w-4 mr-2" />
              Report Type
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="income-statement">Income Statement</SelectItem>
                <SelectItem value="balance-sheet">Balance Sheet</SelectItem>
                <SelectItem value="cash-flow">Cash Flow</SelectItem>
                <SelectItem value="budget-variance">Budget Variance</SelectItem>
                <SelectItem value="revenue-analysis">Revenue Analysis</SelectItem>
                <SelectItem value="expense-analysis">Expense Analysis</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label className="flex items-center mb-2">
              <CreditCard className="h-4 w-4 mr-2" />
              Financial Categories
            </Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="category-revenue" />
                <Label htmlFor="category-revenue" className="text-sm">
                  Revenue
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="category-expenses" />
                <Label htmlFor="category-expenses" className="text-sm">
                  Expenses
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="category-payroll" />
                <Label htmlFor="category-payroll" className="text-sm">
                  Payroll
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="category-capital" />
                <Label htmlFor="category-capital" className="text-sm">
                  Capital Expenditures
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="category-inventory" />
                <Label htmlFor="category-inventory" className="text-sm">
                  Inventory
                </Label>
              </div>
            </div>
          </div>

          <div>
            <Label className="flex items-center mb-2">
              <PieChart className="h-4 w-4 mr-2" />
              Include Visualizations
            </Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="viz-revenue-breakdown" />
                <Label htmlFor="viz-revenue-breakdown" className="text-sm">
                  Revenue Breakdown
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="viz-expense-categories" />
                <Label htmlFor="viz-expense-categories" className="text-sm">
                  Expense Categories
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="viz-trend-analysis" />
                <Label htmlFor="viz-trend-analysis" className="text-sm">
                  Trend Analysis
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="viz-budget-comparison" />
                <Label htmlFor="viz-budget-comparison" className="text-sm">
                  Budget Comparison
                </Label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor="comparisons" className="flex items-center">
          <Receipt className="h-4 w-4 mr-2" />
          Comparative Analysis
        </Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select comparison" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">No Comparison</SelectItem>
            <SelectItem value="previous-period">Previous Period</SelectItem>
            <SelectItem value="same-period-last-year">Same Period Last Year</SelectItem>
            <SelectItem value="budget">Budget</SelectItem>
            <SelectItem value="industry-benchmark">Industry Benchmark</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center space-x-2">
        <Label className="flex items-center">Export Format:</Label>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Checkbox id="format-pdf" />
            <Label htmlFor="format-pdf" className="text-sm">
              PDF
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="format-excel" />
            <Label htmlFor="format-excel" className="text-sm">
              Excel
            </Label>
          </div>
        </div>
      </div>
    </div>
  )
}

// Ferti Report Form Component
function FertiReportForm() {
  return (
    <div className="space-y-6 py-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="dateRange" className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Application Period
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current-season">Current Season</SelectItem>
                <SelectItem value="last-30-days">Last 30 Days</SelectItem>
                <SelectItem value="last-90-days">Last 90 Days</SelectItem>
                <SelectItem value="year-to-date">Year to Date</SelectItem>
                <SelectItem value="previous-year">Previous Year</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="courseArea" className="flex items-center">
              <MapPin className="h-4 w-4 mr-2" />
              Course Area
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select area" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Areas</SelectItem>
                <SelectItem value="greens">Greens</SelectItem>
                <SelectItem value="fairways">Fairways</SelectItem>
                <SelectItem value="tees">Tees</SelectItem>
                <SelectItem value="rough">Rough</SelectItem>
                <SelectItem value="practice-area">Practice Area</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="fertilizerType" className="flex items-center">
              <Leaf className="h-4 w-4 mr-2" />
              Fertilizer Type
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="nitrogen">Nitrogen-based</SelectItem>
                <SelectItem value="phosphorus">Phosphorus-based</SelectItem>
                <SelectItem value="potassium">Potassium-based</SelectItem>
                <SelectItem value="organic">Organic</SelectItem>
                <SelectItem value="slow-release">Slow Release</SelectItem>
                <SelectItem value="liquid">Liquid</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label className="flex items-center mb-2">
              <Ruler className="h-4 w-4 mr-2" />
              Analysis Metrics
            </Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-usage" />
                <Label htmlFor="metrics-usage" className="text-sm">
                  Usage Quantities
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-cost" />
                <Label htmlFor="metrics-cost" className="text-sm">
                  Cost Analysis
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-application-rate" />
                <Label htmlFor="metrics-application-rate" className="text-sm">
                  Application Rates
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-effectiveness" />
                <Label htmlFor="metrics-effectiveness" className="text-sm">
                  Effectiveness Ratings
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-environmental" />
                <Label htmlFor="metrics-environmental" className="text-sm">
                  Environmental Impact
                </Label>
              </div>
            </div>
          </div>

          <div>
            <Label className="flex items-center mb-2">
              <LineChart className="h-4 w-4 mr-2" />
              Include Charts
            </Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="chart-usage-trends" />
                <Label htmlFor="chart-usage-trends" className="text-sm">
                  Usage Trends
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="chart-cost-comparison" />
                <Label htmlFor="chart-cost-comparison" className="text-sm">
                  Cost Comparison
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="chart-effectiveness" />
                <Label htmlFor="chart-effectiveness" className="text-sm">
                  Effectiveness Analysis
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="chart-seasonal-application" />
                <Label htmlFor="chart-seasonal-application" className="text-sm">
                  Seasonal Application
                </Label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor="comparisons" className="flex items-center">
          <Percent className="h-4 w-4 mr-2" />
          Comparative Analysis
        </Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select comparison" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">No Comparison</SelectItem>
            <SelectItem value="previous-period">Previous Period</SelectItem>
            <SelectItem value="same-period-last-year">Same Period Last Year</SelectItem>
            <SelectItem value="industry-standard">Industry Standard</SelectItem>
            <SelectItem value="target-goals">Target Goals</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center space-x-2">
        <Label className="flex items-center">Export Format:</Label>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Checkbox id="format-pdf" />
            <Label htmlFor="format-pdf" className="text-sm">
              PDF
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="format-excel" />
            <Label htmlFor="format-excel" className="text-sm">
              Excel
            </Label>
          </div>
        </div>
      </div>
    </div>
  )
}

// Irrigation Report Form Component
function IrrigationReportForm() {
  return (
    <div className="space-y-6 py-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="dateRange" className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Time Period
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current-season">Current Season</SelectItem>
                <SelectItem value="last-30-days">Last 30 Days</SelectItem>
                <SelectItem value="last-90-days">Last 90 Days</SelectItem>
                <SelectItem value="year-to-date">Year to Date</SelectItem>
                <SelectItem value="previous-year">Previous Year</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="irrigationZones" className="flex items-center">
              <MapPin className="h-4 w-4 mr-2" />
              Irrigation Zones
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select zones" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Zones</SelectItem>
                <SelectItem value="greens">Greens</SelectItem>
                <SelectItem value="fairways">Fairways</SelectItem>
                <SelectItem value="tees">Tees</SelectItem>
                <SelectItem value="rough">Rough</SelectItem>
                <SelectItem value="practice-area">Practice Area</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="dataSource" className="flex items-center">
              <Droplets className="h-4 w-4 mr-2" />
              Data Source
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="irrigation-system">Irrigation System</SelectItem>
                <SelectItem value="weather-station">Weather Station</SelectItem>
                <SelectItem value="soil-sensors">Soil Moisture Sensors</SelectItem>
                <SelectItem value="manual-records">Manual Records</SelectItem>
                <SelectItem value="all-sources">All Sources</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label className="flex items-center mb-2">
              <Ruler className="h-4 w-4 mr-2" />
              Analysis Metrics
            </Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-water-usage" />
                <Label htmlFor="metrics-water-usage" className="text-sm">
                  Water Usage
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-cost" />
                <Label htmlFor="metrics-cost" className="text-sm">
                  Cost Analysis
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-efficiency" />
                <Label htmlFor="metrics-efficiency" className="text-sm">
                  Efficiency Metrics
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-schedule" />
                <Label htmlFor="metrics-schedule" className="text-sm">
                  Schedule Analysis
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-weather-correlation" />
                <Label htmlFor="metrics-weather-correlation" className="text-sm">
                  Weather Correlation
                </Label>
              </div>
            </div>
          </div>

          <div>
            <Label className="flex items-center mb-2">
              <LineChart className="h-4 w-4 mr-2" />
              Include Charts
            </Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="chart-usage-trends" />
                <Label htmlFor="chart-usage-trends" className="text-sm">
                  Usage Trends
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="chart-zone-comparison" />
                <Label htmlFor="chart-zone-comparison" className="text-sm">
                  Zone Comparison
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="chart-weather-impact" />
                <Label htmlFor="chart-weather-impact" className="text-sm">
                  Weather Impact
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="chart-efficiency-analysis" />
                <Label htmlFor="chart-efficiency-analysis" className="text-sm">
                  Efficiency Analysis
                </Label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor="waterConservation" className="flex items-center">
          <Percent className="h-4 w-4 mr-2" />
          Water Conservation Analysis
        </Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select analysis type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">No Analysis</SelectItem>
            <SelectItem value="savings-vs-previous">Savings vs. Previous Period</SelectItem>
            <SelectItem value="savings-vs-baseline">Savings vs. Baseline</SelectItem>
            <SelectItem value="efficiency-improvements">Efficiency Improvements</SelectItem>
            <SelectItem value="conservation-goals">Conservation Goals Progress</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center space-x-2">
        <Label className="flex items-center">Export Format:</Label>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Checkbox id="format-pdf" />
            <Label htmlFor="format-pdf" className="text-sm">
              PDF
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="format-excel" />
            <Label htmlFor="format-excel" className="text-sm">
              Excel
            </Label>
          </div>
        </div>
      </div>
    </div>
  )
}

// Course Utilisation Report Form Component
function UtilisationReportForm() {
  return (
    <div className="space-y-6 py-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="dateRange" className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Time Period
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current-month">Current Month</SelectItem>
                <SelectItem value="previous-month">Previous Month</SelectItem>
                <SelectItem value="current-season">Current Season</SelectItem>
                <SelectItem value="year-to-date">Year to Date</SelectItem>
                <SelectItem value="previous-year">Previous Year</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="playerType" className="flex items-center">
              <Users className="h-4 w-4 mr-2" />
              Player Type
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select player type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Players</SelectItem>
                <SelectItem value="members">Members</SelectItem>
                <SelectItem value="guests">Guests</SelectItem>
                <SelectItem value="public">Public</SelectItem>
                <SelectItem value="tournaments">Tournament Players</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="dayType" className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Day Type
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select day type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Days</SelectItem>
                <SelectItem value="weekdays">Weekdays</SelectItem>
                <SelectItem value="weekends">Weekends</SelectItem>
                <SelectItem value="holidays">Holidays</SelectItem>
                <SelectItem value="tournament-days">Tournament Days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label className="flex items-center mb-2">
              <BarChart className="h-4 w-4 mr-2" />
              Utilization Metrics
            </Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-rounds-played" />
                <Label htmlFor="metrics-rounds-played" className="text-sm">
                  Rounds Played
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-tee-time-utilization" />
                <Label htmlFor="metrics-tee-time-utilization" className="text-sm">
                  Tee Time Utilization
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-pace-of-play" />
                <Label htmlFor="metrics-pace-of-play" className="text-sm">
                  Pace of Play
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-revenue-per-round" />
                <Label htmlFor="metrics-revenue-per-round" className="text-sm">
                  Revenue per Round
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="metrics-cart-usage" />
                <Label htmlFor="metrics-cart-usage" className="text-sm">
                  Cart Usage
                </Label>
              </div>
            </div>
          </div>

          <div>
            <Label className="flex items-center mb-2">
              <LineChart className="h-4 w-4 mr-2" />
              Include Charts
            </Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="chart-daily-distribution" />
                <Label htmlFor="chart-daily-distribution" className="text-sm">
                  Daily Distribution
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="chart-hourly-distribution" />
                <Label htmlFor="chart-hourly-distribution" className="text-sm">
                  Hourly Distribution
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="chart-player-type-breakdown" />
                <Label htmlFor="chart-player-type-breakdown" className="text-sm">
                  Player Type Breakdown
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="chart-utilization-trends" />
                <Label htmlFor="chart-utilization-trends" className="text-sm">
                  Utilization Trends
                </Label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor="capacityAnalysis" className="flex items-center">
          <Percent className="h-4 w-4 mr-2" />
          Capacity Analysis
        </Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select analysis type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">No Analysis</SelectItem>
            <SelectItem value="peak-times">Peak Times Analysis</SelectItem>
            <SelectItem value="underutilized-times">Underutilized Times</SelectItem>
            <SelectItem value="optimization-opportunities">Optimization Opportunities</SelectItem>
            <SelectItem value="capacity-vs-demand">Capacity vs. Demand</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center space-x-2">
        <Label className="flex items-center">Export Format:</Label>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Checkbox id="format-pdf" />
            <Label htmlFor="format-pdf" className="text-sm">
              PDF
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="format-excel" />
            <Label htmlFor="format-excel" className="text-sm">
              Excel
            </Label>
          </div>
        </div>
      </div>
    </div>
  )
}
