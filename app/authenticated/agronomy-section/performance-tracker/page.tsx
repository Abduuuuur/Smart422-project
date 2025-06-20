"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronRight, Users } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Star,
  Leaf,
  Target,
  DollarSign,
  Shield,
  Download,
  Filter,
  RefreshCw,
  TrendingUp,
  Droplets,
  AlertTriangle,
} from "lucide-react"

const breadcrumbItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Performance Tracker", href: "/dashboard/performance" },
]

export default function PerformancePage() {
  const [activeTab, setActiveTab] = useState("esthetique")

  // Summary data
  const summaryData = [
    {
      title: "Aesthetic Rating",
      value: "4.2",
      unit: "/5.0",
      icon: Star,
      trend: "+0.3",
      trendLabel: "vs last month",
      color: "text-amber-600",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
    },
    {
      title: "Sustainability",
      value: "87",
      unit: "%",
      icon: Droplets,
      trend: "+5%",
      trendLabel: "efficiency gain",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    },
    {
      title: "Risk Level",
      value: "Medium",
      unit: "",
      icon: AlertTriangle,
      trend: "2 active",
      trendLabel: "risk events",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
    },
  ]

  // Aesthetic data
  const aestheticData = [
    { zone: "Green 1", score: 4.5, stars: "★★★★★", comments: "Excellent condition, vibrant color" },
    { zone: "Fairway 3", score: 4.2, stars: "★★★★☆", comments: "Good overall, minor brown spots" },
    { zone: "Tee Box 7", score: 3.8, stars: "★★★★☆", comments: "Needs overseeding in corners" },
    { zone: "Green 12", score: 4.7, stars: "★★★★★", comments: "Perfect putting surface" },
    { zone: "Rough Area 5", score: 3.5, stars: "★★★☆☆", comments: "Uneven growth, requires attention" },
    { zone: "Practice Green", score: 4.3, stars: "★★★★☆", comments: "Well maintained, consistent roll" },
  ]

  // Sustainability data
  const sustainabilityData = [
    { resource: "Water Usage", used: "2,450 L", limit: "3,000 L", percentage: 82, status: "Good" },
    { resource: "Fertilizer", used: "45 kg", limit: "60 kg", percentage: 75, status: "Good" },
    { resource: "Pesticides", used: "12 L", limit: "15 L", percentage: 80, status: "Good" },
    { resource: "Energy", used: "1,200 kWh", limit: "1,500 kWh", percentage: 80, status: "Good" },
    { resource: "Fuel", used: "180 L", limit: "200 L", percentage: 90, status: "Warning" },
    { resource: "Seeds", used: "25 kg", limit: "40 kg", percentage: 63, status: "Excellent" },
  ]

  // Playability data
  const playabilityData = [
    { hole: 1, status: "Excellent", condition: "Perfect", observations: "Ideal playing conditions" },
    { hole: 2, status: "Good", condition: "Minor Issues", observations: "Small divot on fairway" },
    { hole: 3, status: "Excellent", condition: "Perfect", observations: "Recently maintained" },
    { hole: 4, status: "Fair", condition: "Needs Attention", observations: "Bunker sand needs replacement" },
    { hole: 5, status: "Good", condition: "Minor Issues", observations: "Tee markers need adjustment" },
    { hole: 6, status: "Excellent", condition: "Perfect", observations: "Outstanding green condition" },
    { hole: 7, status: "Good", condition: "Minor Issues", observations: "Fairway edges need trimming" },
    { hole: 8, status: "Excellent", condition: "Perfect", observations: "Pristine conditions throughout" },
    { hole: 9, status: "Fair", condition: "Needs Attention", observations: "Water hazard maintenance required" },
    { hole: 10, status: "Good", condition: "Minor Issues", observations: "Cart path repair needed" },
    { hole: 11, status: "Excellent", condition: "Perfect", observations: "Exceptional green speed" },
    { hole: 12, status: "Good", condition: "Minor Issues", observations: "Tee box leveling required" },
    { hole: 13, status: "Excellent", condition: "Perfect", observations: "Tournament ready condition" },
    { hole: 14, status: "Fair", condition: "Needs Attention", observations: "Drainage issues after rain" },
    { hole: 15, status: "Good", condition: "Minor Issues", observations: "Pin placement optimization needed" },
    { hole: 16, status: "Excellent", condition: "Perfect", observations: "Signature hole in perfect shape" },
    { hole: 17, status: "Good", condition: "Minor Issues", observations: "Rough areas need attention" },
    { hole: 18, status: "Excellent", condition: "Perfect", observations: "Finishing hole in excellent condition" },
  ]

  // Budget data
  const budgetData = [
    { category: "Maintenance", allocated: "15,000 DH", used: "12,500DH", remaining: "2,500 DH", percentage: 83 },
    { category: "Equipment", allocated: "8,000 DH", used: "7,200 DH", remaining: "800 DH", percentage: 90 },
    { category: "Supplies", allocated: "5,000 DH", used: "3,800 DH", remaining: "1,200 DH", percentage: 76 },
    { category: "Labor", allocated: "20,000 DH", used: "18,500 DH", remaining: "1,500 DH", percentage: 93 },
    { category: "Utilities", allocated: "6,000 DH", used: "5,100 DH", remaining: "900 DH", percentage: 85 },
    { category: "Emergency", allocated: "3,000 DH", used: "500 DH", remaining: "2,500 DH", percentage: 17 },
  ]

  // Risk management data
  const riskData = [
    { event: "Heavy Rain Forecast", level: "High", impact: "Course Flooding", mitigation: "Deploy drainage pumps" },
    { event: "Equipment Failure", level: "Medium", impact: "Maintenance Delay", mitigation: "Backup equipment ready" },
    { event: "Staff Shortage", level: "Low", impact: "Reduced Coverage", mitigation: "Cross-training program" },
    { event: "Pest Outbreak", level: "Medium", impact: "Turf Damage", mitigation: "Preventive treatment applied" },
    { event: "Budget Overrun", level: "Low", impact: "Resource Constraints", mitigation: "Monthly budget reviews" },
    { event: "Weather Extreme", level: "High", impact: "Course Closure", mitigation: "Emergency protocols active" },
  ]

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "excellent":
        return "bg-green-100 text-green-700 border-green-200"
      case "good":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "fair":
      case "warning":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "poor":
        return "bg-red-100 text-red-700 border-red-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getRiskLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "high":
        return "bg-red-100 text-red-700 border-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-700 border-green-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const renderStars = (score: number) => {
    const fullStars = Math.floor(score)
    const hasHalfStar = score % 1 !== 0
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)

    return (
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
        ))}
        {hasHalfStar && <Star className="h-4 w-4 fill-amber-200 text-amber-400" />}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={i} className="h-4 w-4 text-gray-300" />
        ))}
        <span className="ml-2 text-sm font-medium">{score.toFixed(1)}</span>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Breadcrumbs */}
      

      {/* Page Header */}
      
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
         <TrendingUp className="w-6 h-6 text-green-600"/>
                Performance Tracker
        </h1>
        <p className="text-gray-600 mt-1">Monitor and analyze your golf course performance across key metrics</p>
    </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {summaryData.map((item, index) => {
          const IconComponent = item.icon
          return (
            <Card
              key={index}
              className={`hover:shadow-lg transition-all duration-300 hover:-translate-y-1 DH{item.borderColor} border-2`}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">{item.title}</CardTitle>
                <div className={`p-2 rounded-lg {item.bgColor}DH`}>
                  <IconComponent className={`h-5 w-5 {item.color}DH`} />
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

      {/* Performance Metrics */}
      <Card className="hover:shadow-md transition-shadow duration-200">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-lg font-semibold">Performance Metrics</CardTitle>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="esthetique" className="flex items-center gap-2">
                <Star className="h-4 w-4" />
                <span className="hidden sm:inline">Esthétique</span>
              </TabsTrigger>
              <TabsTrigger value="durabilite" className="flex items-center gap-2">
                <Leaf className="h-4 w-4" />
                <span className="hidden sm:inline">Durabilité</span>
              </TabsTrigger>
              <TabsTrigger value="jouabilite" className="flex items-center gap-2">
                <Target className="h-4 w-4" />
                <span className="hidden sm:inline">Jouabilité</span>
              </TabsTrigger>
              <TabsTrigger value="budget" className="flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                <span className="hidden sm:inline">Budget</span>
              </TabsTrigger>
              <TabsTrigger value="risk" className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                <span className="hidden sm:inline">Risques</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="esthetique" className="space-y-4">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Golf Zone</TableHead>
                      <TableHead>Aesthetic Score</TableHead>
                      <TableHead>Comments</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {aestheticData.map((item, index) => (
                      <TableRow key={index} className="hover:bg-gray-50 transition-colors">
                        <TableCell className="font-medium">{item.zone}</TableCell>
                        <TableCell>{renderStars(item.score)}</TableCell>
                        <TableCell className="text-gray-600">{item.comments}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="durabilite" className="space-y-4">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Resource</TableHead>
                      <TableHead>Amount Used</TableHead>
                      <TableHead>Limit</TableHead>
                      <TableHead>Usage %</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sustainabilityData.map((item, index) => (
                      <TableRow key={index} className="hover:bg-gray-50 transition-colors">
                        <TableCell className="font-medium">{item.resource}</TableCell>
                        <TableCell>{item.used}</TableCell>
                        <TableCell>{item.limit}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full transition-all duration-500 DH{
                                  item.percentage > 85
                                    ? "bg-red-500"
                                    : item.percentage > 70
                                      ? "bg-yellow-500"
                                      : "bg-green-500"
                                }DH`}
                                style={{ width: `DH{item.percentage}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium">{item.percentage}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={getStatusColor(item.status)}>
                            {item.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="jouabilite" className="space-y-4">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Hole Number</TableHead>
                      <TableHead>Playability Status</TableHead>
                      <TableHead>Condition</TableHead>
                      <TableHead>Observations</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {playabilityData.map((item, index) => (
                      <TableRow key={index} className="hover:bg-gray-50 transition-colors">
                        <TableCell className="font-medium">Hole {item.hole}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={getStatusColor(item.status)}>
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{item.condition}</TableCell>
                        <TableCell className="text-gray-600">{item.observations}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="budget" className="space-y-4">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Category</TableHead>
                      <TableHead>Allocated</TableHead>
                      <TableHead>Used</TableHead>
                      <TableHead>Remaining</TableHead>
                      <TableHead>Usage %</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {budgetData.map((item, index) => (
                      <TableRow key={index} className="hover:bg-gray-50 transition-colors">
                        <TableCell className="font-medium">{item.category}</TableCell>
                        <TableCell className="text-green-600 font-medium">{item.allocated}</TableCell>
                        <TableCell className="text-red-600 font-medium">{item.used}</TableCell>
                        <TableCell className="text-blue-600 font-medium">{item.remaining}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full transition-all duration-500 DH{
                                  item.percentage > 90
                                    ? "bg-red-500"
                                    : item.percentage > 75
                                      ? "bg-yellow-500"
                                      : "bg-green-500"
                                }`}
                                style={{ width: `DH{item.percentage}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium">{item.percentage}%</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="risk" className="space-y-4">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Risk Event</TableHead>
                      <TableHead>Level</TableHead>
                      <TableHead>Potential Impact</TableHead>
                      <TableHead>Mitigation Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {riskData.map((item, index) => (
                      <TableRow key={index} className="hover:bg-gray-50 transition-colors">
                        <TableCell className="font-medium">{item.event}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={getRiskLevelColor(item.level)}>
                            {item.level}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-600">{item.impact}</TableCell>
                        <TableCell className="text-gray-600">{item.mitigation}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
