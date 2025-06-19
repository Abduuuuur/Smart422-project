"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import {
  Search,
  Plus,
  Mail,
  TrendingUp,
  Users,
  Target,
  DollarSign,
  Phone,
  Edit,
  Eye,
  Filter,
  Download,
  Bell,
  BarChart3,
  UserPlus,
  ShoppingCart,
} from "lucide-react"

interface Customer {
  id: number
  name: string
  type: string
  email: string
  phone: string
  lastInteraction: string
  salesRep: string
  tags: string[]
  status: string
}

// Sample data
const marketingCampaigns = [
  {
    id: 1,
    name: "Spring Golf Membership Drive",
    channel: "Email",
    startDate: "2024-03-01",
    endDate: "2024-03-31",
    status: "Active",
    ctr: "12.5%",
    reach: 2500,
    conversions: 45,
  },
  {
    id: 2,
    name: "Corporate Tournament Promotion",
    channel: "Social Media",
    startDate: "2024-02-15",
    endDate: "2024-04-15",
    status: "Active",
    ctr: "8.3%",
    reach: 5200,
    conversions: 23,
  },
  {
    id: 3,
    name: "Equipment Sale Newsletter",
    channel: "SMS",
    startDate: "2024-01-20",
    endDate: "2024-02-20",
    status: "Completed",
    ctr: "15.2%",
    reach: 1800,
    conversions: 67,
  },
]

const salesOffers = [
  {
    id: 1,
    name: "Premium Membership Package",
    product: "Annual Membership",
    price: "$2,500",
    client: "John Smith",
    status: "Pending",
    salesRep: "Mike Johnson",
    date: "2024-03-15",
  },
  {
    id: 2,
    name: "Corporate Event Package",
    product: "Event Hosting",
    price: "$8,500",
    client: "TechCorp Inc.",
    status: "Confirmed",
    salesRep: "Sarah Davis",
    date: "2024-03-12",
  },
  {
    id: 3,
    name: "Golf Lesson Bundle",
    product: "Training Package",
    price: "$450",
    client: "Emma Wilson",
    status: "Canceled",
    salesRep: "Tom Brown",
    date: "2024-03-10",
  },
]

const customers = [
  {
    id: 1,
    name: "John Smith",
    type: "Individual",
    email: "john.smith@email.com",
    phone: "+1 (555) 123-4567",
    lastInteraction: "2024-03-14",
    salesRep: "Mike Johnson",
    tags: ["VIP", "Regular Player"],
    status: "Active",
  },
  {
    id: 2,
    name: "TechCorp Inc.",
    type: "Business",
    email: "events@techcorp.com",
    phone: "+1 (555) 987-6543",
    lastInteraction: "2024-03-12",
    salesRep: "Sarah Davis",
    tags: ["Partner", "Corporate"],
    status: "Active",
  },
  {
    id: 3,
    name: "Emma Wilson",
    type: "Individual",
    email: "emma.wilson@email.com",
    phone: "+1 (555) 456-7890",
    lastInteraction: "2024-03-10",
    salesRep: "Tom Brown",
    tags: ["Prospect", "Beginner"],
    status: "Inactive",
  },
]

const salesTrendData = [
  { month: "Jan", sales: 45000 },
  { month: "Feb", sales: 52000 },
  { month: "Mar", sales: 48000 },
  { month: "Apr", sales: 61000 },
  { month: "May", sales: 55000 },
  { month: "Jun", sales: 67000 },
]

export default function MarketingSalesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTab, setSelectedTab] = useState("marketing")
  const [isNewCampaignOpen, setIsNewCampaignOpen] = useState(false)
  const [isNewSaleOpen, setIsNewSaleOpen] = useState(false)
  const [isCustomerProfileOpen, setIsCustomerProfileOpen] = useState(false)
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)

  const breadcrumbItems = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Marketing & Sales Management", href: "/dashboard/marketing-sales" },
  ]

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Marketing & Sales Management & Customer</h2>
          <p className="text-muted-foreground">
            Manage your marketing campaigns, sales pipeline, and customer relationships
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <Bell className="h-4 w-4 mr-2" />
            Notifications
          </Button>
        </div>
      </div>


      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">12</div>
            <p className="text-xs text-muted-foreground">+2 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">$67,000</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">1,247</div>
            <p className="text-xs text-muted-foreground">+8% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">24.5%</div>
            <p className="text-xs text-muted-foreground">+3.2% from last month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="marketing">Marketing Management</TabsTrigger>
          <TabsTrigger value="sales">Sales Management</TabsTrigger>
          <TabsTrigger value="customers">Customer Management</TabsTrigger>
        </TabsList>

        {/* Marketing Management Tab */}
        <TabsContent value="marketing" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search campaigns..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 w-[300px]"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
            <Dialog open={isNewCampaignOpen} onOpenChange={setIsNewCampaignOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Campaign
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Create New Marketing Campaign</DialogTitle>
                  <DialogDescription>Set up a new marketing campaign to reach your target audience.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="campaign-name">Campaign Name *</Label>
                      <Input id="campaign-name" placeholder="Enter campaign name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="campaign-channel">Channel *</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select channel" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="email">Email</SelectItem>
                          <SelectItem value="social">Social Media</SelectItem>
                          <SelectItem value="sms">SMS</SelectItem>
                          <SelectItem value="print">Print</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="start-date">Start Date *</Label>
                      <Input id="start-date" type="date" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="end-date">End Date *</Label>
                      <Input id="end-date" type="date" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="target-audience">Target Audience</Label>
                    <Input id="target-audience" placeholder="e.g., Golf enthusiasts, Corporate clients" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="campaign-description">Campaign Description</Label>
                    <Textarea id="campaign-description" placeholder="Describe your campaign objectives and content" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="budget">Budget ($)</Label>
                    <Input id="budget" type="number" placeholder="Enter campaign budget" />
                  </div>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsNewCampaignOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsNewCampaignOpen(false)}>Create Campaign</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Marketing Campaigns</CardTitle>
              <CardDescription>Manage and track your marketing campaigns</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Campaign Name</TableHead>
                    <TableHead>Channel</TableHead>
                    <TableHead>Start Date</TableHead>
                    <TableHead>End Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>CTR</TableHead>
                    <TableHead>Reach</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {marketingCampaigns.map((campaign) => (
                    <TableRow key={campaign.id}>
                      <TableCell className="font-medium">{campaign.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{campaign.channel}</Badge>
                      </TableCell>
                      <TableCell>{campaign.startDate}</TableCell>
                      <TableCell>{campaign.endDate}</TableCell>
                      <TableCell>
                        <Badge variant={campaign.status === "Active" ? "default" : "secondary"}>
                          {campaign.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{campaign.ctr}</TableCell>
                      <TableCell>{campaign.reach.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sales Management Tab */}
        <TabsContent value="sales" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Sales Today</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">$3,240</div>
                <p className="text-xs text-muted-foreground">+18% from yesterday</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">New Leads</CardTitle>
                <UserPlus className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">23</div>
                <p className="text-xs text-muted-foreground">+5 from yesterday</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Offers</CardTitle>
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-amber-600">8</div>
                <p className="text-xs text-muted-foreground">Requires follow-up</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">32%</div>
                <p className="text-xs text-muted-foreground">+4% this month</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Sales Trend</CardTitle>
                <CardDescription>Monthly sales performance</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={salesTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, "Sales"]} />
                    <Line type="monotone" dataKey="sales" stroke="#16a34a" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Sales Offers</CardTitle>
                  <CardDescription>Manage your sales pipeline</CardDescription>
                </div>
                <Dialog open={isNewSaleOpen} onOpenChange={setIsNewSaleOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Sale
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                      <DialogTitle>Add New Sale Offer</DialogTitle>
                      <DialogDescription>Create a new sales offer for a customer.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="offer-name">Offer Name *</Label>
                          <Input id="offer-name" placeholder="Enter offer name" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="product-service">Product/Service *</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select product/service" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="membership">Membership</SelectItem>
                              <SelectItem value="event">Event Hosting</SelectItem>
                              <SelectItem value="lessons">Golf Lessons</SelectItem>
                              <SelectItem value="equipment">Equipment</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="price">Price ($) *</Label>
                          <Input id="price" type="number" placeholder="Enter price" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="client-name">Client Name *</Label>
                          <Input id="client-name" placeholder="Enter client name" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="sales-rep">Sales Representative</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select sales rep" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="mike">Mike Johnson</SelectItem>
                            <SelectItem value="sarah">Sarah Davis</SelectItem>
                            <SelectItem value="tom">Tom Brown</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="offer-description">Offer Description</Label>
                        <Textarea id="offer-description" placeholder="Describe the offer details" />
                      </div>
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setIsNewSaleOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={() => setIsNewSaleOpen(false)}>Create Offer</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {salesOffers.slice(0, 3).map((offer) => (
                    <div key={offer.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{offer.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {offer.client} • {offer.price}
                        </p>
                      </div>
                      <Badge
                        variant={
                          offer.status === "Confirmed"
                            ? "default"
                            : offer.status === "Pending"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {offer.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Customer Management Tab */}
        <TabsContent value="customers" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search customers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 w-[300px]"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Customer
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Customer Database</CardTitle>
              <CardDescription>Manage your customer relationships and interactions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Last Interaction</TableHead>
                    <TableHead>Sales Rep</TableHead>
                    <TableHead>Tags</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customers.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>
                              {customer.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{customer.name}</p>
                            <p className="text-sm text-muted-foreground">{customer.status}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{customer.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm">{customer.email}</p>
                          <p className="text-sm text-muted-foreground">{customer.phone}</p>
                        </div>
                      </TableCell>
                      <TableCell>{customer.lastInteraction}</TableCell>
                      <TableCell>{customer.salesRep}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {customer.tags.map((tag, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Dialog
                            open={isCustomerProfileOpen && selectedCustomer?.id === customer.id}
                            onOpenChange={(open) => {
                              setIsCustomerProfileOpen(open)
                              if (!open) setSelectedCustomer(null)
                            }}
                          >
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm" onClick={() => setSelectedCustomer(customer)}>
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[600px]">
                              <DialogHeader>
                                <DialogTitle>Customer Profile</DialogTitle>
                                <DialogDescription>View and manage customer information</DialogDescription>
                              </DialogHeader>
                              {selectedCustomer && (
                                <div className="space-y-4">
                                  <div className="flex items-center space-x-4">
                                    <Avatar className="h-16 w-16">
                                      <AvatarFallback className="text-lg">
                                        {selectedCustomer.name
                                          .split(" ")
                                          .map((n) => n[0])
                                          .join("")}
                                      </AvatarFallback>
                                    </Avatar>
                                    <div>
                                      <h3 className="text-lg font-semibold">{selectedCustomer.name}</h3>
                                      <p className="text-muted-foreground">{selectedCustomer.type} Customer</p>
                                      <div className="flex space-x-2 mt-2">
                                        {selectedCustomer.tags.map((tag, index) => (
                                          <Badge key={index} variant="secondary">
                                            {tag}
                                          </Badge>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <Label>Email</Label>
                                      <p className="text-sm">{selectedCustomer.email}</p>
                                    </div>
                                    <div>
                                      <Label>Phone</Label>
                                      <p className="text-sm">{selectedCustomer.phone}</p>
                                    </div>
                                    <div>
                                      <Label>Sales Representative</Label>
                                      <p className="text-sm">{selectedCustomer.salesRep}</p>
                                    </div>
                                    <div>
                                      <Label>Last Interaction</Label>
                                      <p className="text-sm">{selectedCustomer.lastInteraction}</p>
                                    </div>
                                  </div>
                                  <div>
                                    <Label>Recent Activity</Label>
                                    <div className="mt-2 space-y-2">
                                      <div className="flex items-center space-x-2 text-sm">
                                        <Mail className="h-4 w-4 text-muted-foreground" />
                                        <span>Email sent - Spring promotion</span>
                                        <span className="text-muted-foreground">2 days ago</span>
                                      </div>
                                      <div className="flex items-center space-x-2 text-sm">
                                        <Phone className="h-4 w-4 text-muted-foreground" />
                                        <span>Phone call - Membership inquiry</span>
                                        <span className="text-muted-foreground">1 week ago</span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                              <div className="flex justify-end space-x-2">
                                <Button variant="outline">
                                  <Mail className="h-4 w-4 mr-2" />
                                  Send Email
                                </Button>
                                <Button>
                                  <Edit className="h-4 w-4 mr-2" />
                                  Edit Profile
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button variant="ghost" size="sm">
                            <Mail className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
