"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  ShoppingCart,
  Euro,
  TrendingUp,
  TrendingDown,
  CalendarIcon,
  Plus,
  Download,
  Search,
  Eye,
  Edit,
  X,
  Check,
  Upload,
  FileText,
  Package,
  Truck,
  AlertCircle,
  PieChart,
  BarChart3,
  DollarSign,
} from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

// Mock data
const budgetOverview = {
  totalBudget: 150000,
  usedBudget: 89500,
  remainingBudget: 60500,
  monthlySpending: [
    { month: "Jan", amount: 12500 },
    { month: "Feb", amount: 15200 },
    { month: "Mar", amount: 18300 },
    { month: "Apr", amount: 14800 },
    { month: "May", amount: 16200 },
    { month: "Jun", amount: 12500 },
  ],
  categorySpending: [
    { category: "Machinery", amount: 35000, percentage: 39 },
    { category: "Maintenance", amount: 25000, percentage: 28 },
    { category: "HR", amount: 18500, percentage: 21 },
    { category: "Consumables", amount: 11000, percentage: 12 },
  ],
}

const purchaseRequests = [
  {
    id: 1,
    itemName: "Machine 1",
    quantity: 1,
    category: "Machinery",
    priority: "High",
    reason: "Remplacement tondeuse défaillante",
    estimatedCost: 25000,
    supplier: "Toro Equipment",
    neededBy: "2024-02-15",
    requester: "Badou Nawfal",
    dateRequested: "2024-01-10",
    status: "Pending",
    expectedDelivery: "2024-02-20",
  },
  {
    id: 2,
    itemName: "Machine 1",
    quantity: 50,
    category: "Consumables",
    priority: "Medium",
    reason: "Stock de printemps",
    estimatedCost: 1200,
    supplier: "AgriSupply",
    neededBy: "2024-03-01",
    requester: "Mariam allam",
    dateRequested: "2024-01-12",
    status: "Approved",
    expectedDelivery: "2024-02-28",
  },
  {
    id: 3,
    itemName: "Machine 1",
    quantity: 1,
    category: "Maintenance",
    priority: "High",
    reason: "Réparation urgente tracteur principal",
    estimatedCost: 850,
    supplier: "Jalil abdu",
    neededBy: "2024-01-25",
    requester: "jalil abdu",
    dateRequested: "2024-01-15",
    status: "In Progress",
    expectedDelivery: "2024-01-22",
  },
  
]

const budgetHistory = [
  {
    id: 1,
    category: "Machinery",
    allocatedBudget: 50000,
    usedBudget: 35000,
    month: "January",
    year: 2024,
    variance: -15000,
  },
  {
    id: 2,
    category: "Maintenance",
    allocatedBudget: 30000,
    usedBudget: 25000,
    month: "January",
    year: 2024,
    variance: -5000,
  },
  {
    id: 3,
    category: "HR",
    allocatedBudget: 20000,
    usedBudget: 18500,
    month: "January",
    year: 2024,
    variance: -1500,
  },
  {
    id: 4,
    category: "Consumables",
    allocatedBudget: 15000,
    usedBudget: 11000,
    month: "January",
    year: 2024,
    variance: -4000,
  },
]

export default function AchatSuiviBudgetPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [selectedPriority, setSelectedPriority] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [date, setDate] = useState<Date>()
  const [isNewRequestOpen, setIsNewRequestOpen] = useState(false)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">On hold</Badge>
      case "Approved":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Approved</Badge>
      case "Refused":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-200">Denied</Badge>
      case "In Progress":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">In progress</Badge>
      case "Delivered":
        return <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-200">Delivered</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "High":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-200">Haute</Badge>
      case "Medium":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">Average</Badge>
      case "Low":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Low</Badge>
      default:
        return <Badge>{priority}</Badge>
    }
  }

  const filteredRequests = purchaseRequests.filter((request) => {
    const matchesSearch =
      request.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.supplier.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || request.category === selectedCategory
    const matchesStatus = selectedStatus === "all" || request.status === selectedStatus
    const matchesPriority = selectedPriority === "all" || request.priority === selectedPriority
    return matchesSearch && matchesCategory && matchesStatus && matchesPriority
  })

  const budgetUsagePercentage = (budgetOverview.usedBudget / budgetOverview.totalBudget) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Top Navigation */}
      <div className="bg-white border-b border-purple-100 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <ShoppingCart className="w-6 h-6 text-purple-600" />
                Purchase & Follow & Budget
              </h1>
              <p className="text-gray-600 mt-1">Purchasing management, order tracking and budget control</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Dialog open={isNewRequestOpen} onOpenChange={setIsNewRequestOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                    <Plus className="w-4 h-4 mr-2" />
                    New request
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Create a Purchase Request</DialogTitle>
                    <DialogDescription>Complete the form to submit a new request</DialogDescription>
                  </DialogHeader>
                  <div className="grid grid-cols-2 gap-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="itemName">Article Name</Label>
                      <Input id="itemName" placeholder="Ex: Tondeuse Toro..." />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="quantity">Quantity</Label>
                      <Input id="quantity" type="number" placeholder="1" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="machinery">Machinery</SelectItem>
                          <SelectItem value="maintenance">Maintenance</SelectItem>
                          <SelectItem value="consumables">Consumables</SelectItem>
                          <SelectItem value="infrastructure">Infrastructure</SelectItem>
                          <SelectItem value="safety">Safety</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="priority">Priority</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="medium">Average</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="estimatedCost">Estimated Cost (DH)</Label>
                      <Input id="estimatedCost" type="number" placeholder="0" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="supplier">Supplier</Label>
                      <Input id="supplier" placeholder="Supplier name" />
                    </div>
                    <div className="col-span-2 space-y-2">
                      <Label htmlFor="reason">Reason for Request</Label>
                      <Textarea id="reason" placeholder="Explain why this purchase is necessary..." />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="neededBy">Deadline</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !date && "text-muted-foreground",
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, "PPP") : <span>Select a date</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="file">Quote/Specifications</Label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Drag a file or click to browse</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end gap-3">
                    <Button variant="outline" onClick={() => setIsNewRequestOpen(false)}>
                      Cancel
                    </Button>
                    <Button className="bg-purple-600 hover:bg-purple-700" onClick={() => setIsNewRequestOpen(false)}>
                    Submit the Request
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Budget Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-purple-700">Total Budget</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-900">{budgetOverview.totalBudget.toLocaleString()}DH</div>
              <p className="text-xs text-purple-600 flex items-center gap-1">
                <Euro className="w-3 h-3" />
                Year 2024
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Budget Used</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900">{budgetOverview.usedBudget.toLocaleString()}DH</div>
              <p className="text-xs text-blue-600 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                {budgetUsagePercentage.toFixed(1)}% used
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-700">Remaining Budget</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-900">
                {budgetOverview.remainingBudget.toLocaleString()}DH
              </div>
              <p className="text-xs text-green-600 flex items-center gap-1">
                <TrendingDown className="w-3 h-3" />
                {(100 - budgetUsagePercentage).toFixed(1)}% Available
              </p>
            </CardContent>
          </Card>

          <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-orange-700">Current Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-900">
                {purchaseRequests.filter((r) => r.status === "Pending" || r.status === "In Progress").length}
              </div>
              <p className="text-xs text-orange-600 flex items-center gap-1">
                <Package className="w-3 h-3" />To be processed
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Budget Usage Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-purple-600" />
              Use of the Budget
            </CardTitle>
            <CardDescription>Progression of budget utilization compared to total allocation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span className="font-medium">{budgetUsagePercentage.toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className={`h-4 rounded-full transition-all duration-500 ${
                    budgetUsagePercentage > 80
                      ? "bg-red-500"
                      : budgetUsagePercentage > 60
                        ? "bg-yellow-500"
                        : "bg-green-500"
                  }`}
                  style={{ width: `${budgetUsagePercentage}%` }}
                ></div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                {budgetOverview.categorySpending.map((category) => (
                  <div key={category.category} className="text-center p-3 border rounded-lg">
                    <div className="font-medium text-gray-900">{category.category}</div>
                    <div className="text-lg font-bold text-purple-600">{category.amount.toLocaleString()}DH</div>
                    <div className="text-xs text-gray-500">{category.percentage}% of the total</div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs defaultValue="requests" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-purple-50 border border-purple-200">
            <TabsTrigger value="requests" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Requests
            </TabsTrigger>
            <TabsTrigger value="tracking" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Truck className="w-4 h-4 mr-2" />
              Follow
            </TabsTrigger>
            <TabsTrigger value="budget" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <DollarSign className="w-4 h-4 mr-2" />
              Budget
            </TabsTrigger>
            <TabsTrigger value="history" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <FileText className="w-4 h-4 mr-2" />
              History
            </TabsTrigger>
          </TabsList>

          {/* Purchase Requests Tab */}
          <TabsContent value="requests" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <ShoppingCart className="w-5 h-5 text-purple-600" />
                      Purchase Requests
                    </CardTitle>
                    <CardDescription>Manage all purchase requests and their status</CardDescription>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        placeholder="Rechercher..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Catégorie" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="Machinery">Machinery</SelectItem>
                        <SelectItem value="Maintenance">Maintenance</SelectItem>
                        <SelectItem value="Consumables">Consumables</SelectItem>
                        <SelectItem value="Infrastructure">Infrastructure</SelectItem>
                        <SelectItem value="Safety">Safety</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Statut" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="Pending">On hold</SelectItem>
                        <SelectItem value="Approved">Approuved</SelectItem>
                        <SelectItem value="Refused">Refused</SelectItem>
                        <SelectItem value="In Progress">In progress</SelectItem>
                        <SelectItem value="Delivered">delivered</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={selectedPriority} onValueChange={setSelectedPriority}>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Priorité" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Medium">Average</SelectItem>
                        <SelectItem value="Low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Article</TableHead>
                      <TableHead>Applicant</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Estimated Cost</TableHead>
                      <TableHead>Supplier</TableHead>
                      <TableHead>Deadline</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRequests.map((request) => (
                      <TableRow key={request.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{request.itemName}</div>
                            <div className="text-sm text-gray-500">Qté: {request.quantity}</div>
                          </div>
                        </TableCell>
                        <TableCell>{request.requester}</TableCell>
                        <TableCell>{request.category}</TableCell>
                        <TableCell>{getPriorityBadge(request.priority)}</TableCell>
                        <TableCell className="font-medium">{request.estimatedCost.toLocaleString()}DH</TableCell>
                        <TableCell>{request.supplier}</TableCell>
                        <TableCell>{request.neededBy}</TableCell>
                        <TableCell>{getStatusBadge(request.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            {request.status === "Pending" && (
                              <>
                                <Button variant="ghost" size="sm" className="text-green-600 hover:text-green-700">
                                  <Check className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                                  <X className="w-4 h-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Purchase Tracking Tab */}
          <TabsContent value="tracking" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="w-5 h-5 text-purple-600" />
                  Delivery Tracking
                </CardTitle>
                <CardDescription>Track the status of orders and deliveries</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {purchaseRequests
                    .filter((r) => r.status === "Approved" || r.status === "In Progress" || r.status === "Delivered")
                    .map((request) => (
                      <div key={request.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <div className="font-medium">{request.itemName}</div>
                            <div className="text-sm text-gray-500">
                              {request.supplier} • Ordered on {request.dateRequested}
                            </div>
                          </div>
                          {getStatusBadge(request.status)}
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <div className="text-gray-500">Cost</div>
                            <div className="font-medium">{request.estimatedCost.toLocaleString()}DH</div>
                          </div>
                          <div>
                            <div className="text-gray-500">Expected Delivery</div>
                            <div className="font-medium">{request.expectedDelivery}</div>
                          </div>
                          <div>
                            <div className="text-gray-500">Applicant</div>
                            <div className="font-medium">{request.requester}</div>
                          </div>
                        </div>
                        {request.status === "In Progress" && (
                          <div className="mt-3 pt-3 border-t">
                            <div className="flex items-center gap-2">
                              <Button size="sm" variant="outline">
                                <Upload className="w-4 h-4 mr-2" />
                                Add Invoice
                              </Button>
                              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                <Check className="w-4 h-4 mr-2" />
                                Mark as Delivered
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Budget Allocation Tab */}
          <TabsContent value="budget" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-purple-600" />
                    Distribution by Category
                  </CardTitle>
                  <CardDescription>Budget distribution by department</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {budgetOverview.categorySpending.map((category) => (
                      <div key={category.category} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{category.category}</span>
                          <span>
                            {category.amount.toLocaleString()}DH ({category.percentage}%)
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-purple-600 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${category.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-purple-600" />
                    Monthly Expenses
                  </CardTitle>
                  <CardDescription>Evolution of expenses over 6 months</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {budgetOverview.monthlySpending.map((month) => (
                      <div key={month.month} className="flex items-center justify-between">
                        <div className="w-12 text-sm font-medium">{month.month}</div>
                        <div className="flex-1 mx-4">
                          <div className="w-full bg-gray-200 rounded-full h-3">
                            <div
                              className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                              style={{ width: `${(month.amount / 20000) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                        <div className="w-20 text-sm font-medium text-right">{month.amount.toLocaleString()}DH</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Budget History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-purple-600" />
                      Budget History
                    </CardTitle>
                    <CardDescription>Allocation vs usage by category</CardDescription>
                  </div>
                  <div className="flex items-center gap-3">
                    <Select>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Month" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="january">January</SelectItem>
                        <SelectItem value="february">February</SelectItem>
                        <SelectItem value="march">Mars</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Year" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2023">2023</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Category</TableHead>
                      <TableHead>Allocated Budget</TableHead>
                      <TableHead>Budget Used</TableHead>
                      <TableHead>Variance</TableHead>
                      <TableHead>% Use</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {budgetHistory.map((item) => {
                      const utilizationPercentage = (item.usedBudget / item.allocatedBudget) * 100
                      return (
                        <TableRow key={item.id}>
                          <TableCell className="font-medium">{item.category}</TableCell>
                          <TableCell>{item.allocatedBudget.toLocaleString()}DH</TableCell>
                          <TableCell>{item.usedBudget.toLocaleString()}DH</TableCell>
                          <TableCell>
                            <span
                              className={`flex items-center gap-1 ${
                                item.variance < 0 ? "text-green-600" : "text-red-600"
                              }`}
                            >
                              {item.variance < 0 ? (
                                <TrendingDown className="w-4 h-4" />
                              ) : (
                                <TrendingUp className="w-4 h-4" />
                              )}
                              {Math.abs(item.variance).toLocaleString()}DH
                            </span>
                          </TableCell>
                          <TableCell>{utilizationPercentage.toFixed(1)}%</TableCell>
                          <TableCell>
                            {utilizationPercentage > 90 ? (
                              <Badge className="bg-red-100 text-red-800">Critical</Badge>
                            ) : utilizationPercentage > 75 ? (
                              <Badge className="bg-yellow-100 text-yellow-800">Attention</Badge>
                            ) : (
                              <Badge className="bg-green-100 text-green-800">Normal</Badge>
                            )}
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Budget Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                  Budget Alerts
                </CardTitle>
                <CardDescription>Important Budget Notifications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center gap-2 text-red-800 font-medium mb-1">
                      <AlertCircle className="w-4 h-4" />
                      Budget Machinery Review
                    </div>
                    <div className="text-sm text-red-700">
                    70% of the annual budget has already been used. Be careful with your future purchases.
                    </div>
                  </div>

                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center gap-2 text-yellow-800 font-medium mb-1">
                      <AlertCircle className="w-4 h-4" />
                      Pending requests
                    </div>
                    <div className="text-sm text-yellow-700">
                    3 purchase requests awaiting approval for a total of DH1,250.
                    </div>
                  </div>

                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center gap-2 text-blue-800 font-medium mb-1">
                      <AlertCircle className="w-4 h-4" />
                      Savings made
                    </div>
                    <div className="text-sm text-blue-700">
                    4,000DH of savings made this month thanks to supplier negotiations.
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
