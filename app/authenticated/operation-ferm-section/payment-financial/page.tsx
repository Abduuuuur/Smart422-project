"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import {
  CreditCard,
  DollarSign,
  Receipt,
  ShoppingCart,
  Users,
  AlertTriangle,
  FileText,
  Send,
  Download,
  Plus,
  Clock,
  CheckCircle,
  Smartphone,
  Banknote,
  Wallet,
} from "lucide-react"

// Sample data
const recentTransactions = [
  {
    id: "TXN001",
    item: "Golf Cart Rental",
    amount: 45.0,
    time: "10:30 AM",
    method: "Credit Card",
    status: "Completed",
  },
  { id: "TXN002", item: "Pro Shop - Golf Balls", amount: 25.99, time: "11:15 AM", method: "Cash", status: "Completed" },
  {
    id: "TXN003",
    item: "Restaurant - Lunch",
    amount: 32.5,
    time: "12:45 PM",
    method: "Mobile Pay",
    status: "Completed",
  },
  { id: "TXN004", item: "Equipment Rental", amount: 75.0, time: "2:20 PM", method: "Credit Card", status: "Pending" },
]

const salesData = [
  { month: "Jan", equipment: 12500, proshop: 8300, fnb: 15600 },
  { month: "Feb", equipment: 14200, proshop: 9100, fnb: 17200 },
  { month: "Mar", equipment: 16800, proshop: 10500, fnb: 19800 },
  { month: "Apr", equipment: 15300, proshop: 9800, fnb: 18500 },
  { month: "May", equipment: 18900, proshop: 11200, fnb: 21300 },
  { month: "Jun", equipment: 20100, proshop: 12800, fnb: 23400 },
]

const invoices = [
  {
    id: "INV-001",
    client: "Green Valley Golf Club",
    amount: 2500.0,
    status: "Paid",
    dueDate: "2024-01-15",
    paidDate: "2024-01-10",
  },
  {
    id: "INV-002",
    client: "Mountain View Resort",
    amount: 1800.0,
    status: "Unpaid",
    dueDate: "2024-01-20",
    paidDate: null,
  },
  {
    id: "INV-003",
    client: "Sunset Golf Course",
    amount: 3200.0,
    status: "Overdue",
    dueDate: "2024-01-05",
    paidDate: null,
  },
  {
    id: "INV-004",
    client: "Riverside Country Club",
    amount: 1500.0,
    status: "Paid",
    dueDate: "2024-01-25",
    paidDate: "2024-01-22",
  },
]

const members = [
  {
    id: "M001",
    name: "John Smith",
    type: "Premium",
    dueAmount: 150.0,
    lastPayment: "2023-12-15",
    nextDue: "2024-01-15",
    status: "Current",
  },
  {
    id: "M002",
    name: "Sarah Johnson",
    type: "Standard",
    dueAmount: 100.0,
    lastPayment: "2023-11-20",
    nextDue: "2023-12-20",
    status: "Overdue",
  },
  {
    id: "M003",
    name: "Mike Wilson",
    type: "Premium",
    dueAmount: 150.0,
    lastPayment: "2024-01-01",
    nextDue: "2024-02-01",
    status: "Current",
  },
  {
    id: "M004",
    name: "Emily Davis",
    type: "VIP",
    dueAmount: 250.0,
    lastPayment: "2023-12-28",
    nextDue: "2024-01-28",
    status: "Current",
  },
]

const paymentMethods = [
  { name: "Credit Cards", icon: CreditCard, status: "Active", transactions: 1250, revenue: 45600 },
  { name: "Mobile Payments", icon: Smartphone, status: "Active", transactions: 890, revenue: 32400 },
  { name: "Bank Transfer", icon: Banknote, status: "Active", transactions: 340, revenue: 28900 },
  { name: "Cash", icon: Wallet, status: "Active", transactions: 560, revenue: 15200 },
]

export default function PaymentFinancialPage() {
  const [activeTab, setActiveTab] = useState("pos")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [isProcessSaleOpen, setIsProcessSaleOpen] = useState(false)
  const [isCreateInvoiceOpen, setIsCreateInvoiceOpen] = useState(false)
  const [isPaymentGatewayOpen, setIsPaymentGatewayOpen] = useState(false)



  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Payment & Financial</h1>
              <p className="text-gray-600 mt-1">Comprehensive financial management system</p>
            </div>
            <div className="flex items-center gap-4">
              <Card className="px-4 py-2">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="text-sm text-gray-600">Today's Revenue</p>
                    <p className="font-bold text-green-600">2,000,00 DH</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
          
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="pos">POS System</TabsTrigger>
            <TabsTrigger value="sales">Sales by Category</TabsTrigger>
            <TabsTrigger value="billing">Billing & Invoicing</TabsTrigger>
            <TabsTrigger value="membership">Membership & Fees</TabsTrigger>
            <TabsTrigger value="tracking">Payment Tracking</TabsTrigger>
            <TabsTrigger value="gateways">Payment Gateways</TabsTrigger>
          </TabsList>

          {/* POS System */}
          <TabsContent value="pos" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Today's Sales</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">2,000.50 DH</div>
                  <p className="text-xs text-gray-600">+12.5% from yesterday</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Transactions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">156</div>
                  <p className="text-xs text-gray-600">+8 from yesterday</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Avg. Transaction</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">18.25 DH</div>
                  <p className="text-xs text-gray-600">+2.1% from yesterday</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Active Terminals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">4/4</div>
                  <p className="text-xs text-gray-600">All systems online</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShoppingCart className="h-5 w-5" />
                    Quick Sale
                  </CardTitle>
                  <CardDescription>Process new transactions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Button className="h-20 flex-col gap-2">
                      <Receipt className="h-6 w-6" />
                      Equipment Rental
                    </Button>
                    <Button className="h-20 flex-col gap-2" variant="outline">
                      <Users className="h-6 w-6" />
                      Membership
                    </Button>
                    <Button className="h-20 flex-col gap-2" variant="outline">
                      <ShoppingCart className="h-6 w-6" />
                      Pro Shop
                    </Button>
                    <Button className="h-20 flex-col gap-2" variant="outline">
                      <DollarSign className="h-6 w-6" />
                      F&B
                    </Button>
                  </div>
                  <Dialog open={isProcessSaleOpen} onOpenChange={setIsProcessSaleOpen}>
                    <DialogTrigger asChild>
                      <Button className="w-full">
                        <Plus className="h-4 w-4 mr-2" />
                        Process Custom Sale
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Process Sale</DialogTitle>
                        <DialogDescription>Enter sale details</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="item">Item/Service</Label>
                          <Input id="item" placeholder="Enter item name" />
                        </div>
                        <div>
                          <Label htmlFor="amount">Amount</Label>
                          <Input id="amount" type="number" placeholder="0.00" />
                        </div>
                        <div>
                          <Label htmlFor="payment-method">Payment Method</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select payment method" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="credit">Credit Card</SelectItem>
                              <SelectItem value="cash">Cash</SelectItem>
                              <SelectItem value="mobile">Mobile Pay</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <Button className="w-full">Process Payment</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Transactions</CardTitle>
                  <CardDescription>Latest POS activity</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentTransactions.map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">{transaction.item}</p>
                          <p className="text-sm text-gray-600">
                            {transaction.time} • {transaction.method}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">{transaction.amount}DH</p>
                          <Badge variant={transaction.status === "Completed" ? "default" : "secondary"}>
                            {transaction.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Sales by Category */}
          <TabsContent value="sales" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Receipt className="h-5 w-5 text-blue-600" />
                    Equipment Sales
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">20,100 DH</div>
                  <p className="text-sm text-gray-600">This month</p>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Golf Carts</span>
                      <span>12,500 DH</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Equipment Rental</span>
                      <span>7,600 DH</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShoppingCart className="h-5 w-5 text-green-600" />
                    Proshop Sales
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12,800 DH</div>
                  <p className="text-sm text-gray-600">This month</p>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Apparel</span>
                      <span>8,200 DH</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Golf Accessories</span>
                      <span>4,600 DH</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-orange-600" />
                    F&B Sales
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">23,400 DH</div>
                  <p className="text-sm text-gray-600">This month</p>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Restaurant</span>
                      <span>15,800 DH</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Beverages</span>
                      <span>7,600 DH</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Sales Trends</CardTitle>
                <CardDescription>Monthly sales performance by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="equipment" fill="#3b82f6" name="Equipment" />
                    <Bar dataKey="proshop" fill="#10b981" name="Proshop" />
                    <Bar dataKey="fnb" fill="#f59e0b" name="F&B" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Billing & Invoicing */}
          <TabsContent value="billing" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold">Invoice Management</h3>
                <p className="text-gray-600">Manage client invoices and payments</p>
              </div>
              <Dialog open={isCreateInvoiceOpen} onOpenChange={setIsCreateInvoiceOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Invoice
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Invoice</DialogTitle>
                    <DialogDescription>Generate a new invoice for a client</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="client">Client</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select client" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="client1">Green Valley Golf Club</SelectItem>
                          <SelectItem value="client2">Mountain View Resort</SelectItem>
                          <SelectItem value="client3">Sunset Golf Course</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="amount">Amount</Label>
                      <Input id="amount" type="number" placeholder="0.00" />
                    </div>
                    <div>
                      <Label htmlFor="due-date">Due Date</Label>
                      <Input id="due-date" type="date" />
                    </div>
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea id="description" placeholder="Invoice description" />
                    </div>
                    <Button className="w-full">Create Invoice</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Invoice ID</TableHead>
                      <TableHead>Client</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {invoices.map((invoice) => (
                      <TableRow key={invoice.id}>
                        <TableCell className="font-medium">{invoice.id}</TableCell>
                        <TableCell>{invoice.client}</TableCell>
                        <TableCell>{invoice.amount.toFixed(2)} DH</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              invoice.status === "Paid"
                                ? "default"
                                : invoice.status === "Overdue"
                                  ? "destructive"
                                  : "secondary"
                            }
                          >
                            {invoice.status === "Paid" && <CheckCircle className="h-3 w-3 mr-1" />}
                            {invoice.status === "Overdue" && <AlertTriangle className="h-3 w-3 mr-1" />}
                            {invoice.status === "Unpaid" && <Clock className="h-3 w-3 mr-1" />}
                            {invoice.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{invoice.dueDate}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <FileText className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Send className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Download className="h-4 w-4" />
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

          {/* Membership & Fees */}
          <TabsContent value="membership" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Total Members</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1,247</div>
                  <p className="text-xs text-gray-600">+23 this month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Outstanding Dues</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">12,450 DH</div>
                  <p className="text-xs text-gray-600">45 overdue accounts</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">This Month</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">89,200 DH</div>
                  <p className="text-xs text-gray-600">Collected dues</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Auto-Reminders</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">156</div>
                  <p className="text-xs text-gray-600">Sent this week</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Member Dues Management</CardTitle>
                <CardDescription>Track membership payments and dues</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Member</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Due Amount</TableHead>
                      <TableHead>Last Payment</TableHead>
                      <TableHead>Next Due</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {members.map((member) => (
                      <TableRow key={member.id}>
                        <TableCell className="font-medium">{member.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{member.type}</Badge>
                        </TableCell>
                        <TableCell>{member.dueAmount.toFixed(2)}DH</TableCell>
                        <TableCell>{member.lastPayment}</TableCell>
                        <TableCell>{member.nextDue}</TableCell>
                        <TableCell>
                          <Badge variant={member.status === "Current" ? "default" : "destructive"}>
                            {member.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Send className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <FileText className="h-4 w-4" />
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

          {/* Payment Tracking */}
          <TabsContent value="tracking" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    Completed Payments
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">1,234</div>
                  <p className="text-sm text-gray-600">This month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-yellow-600" />
                    Pending Payments
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-yellow-600">67</div>
                  <p className="text-sm text-gray-600">Awaiting processing</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                    Overdue Payments
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">23</div>
                  <p className="text-sm text-gray-600">Require attention</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Automated Invoicing Settings</CardTitle>
                <CardDescription>Configure automatic invoice generation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="auto-membership">Membership Dues</Label>
                    <p className="text-sm text-gray-600">Automatically generate monthly membership invoices</p>
                  </div>
                  <Switch id="auto-membership" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="auto-equipment">Equipment Rentals</Label>
                    <p className="text-sm text-gray-600">Auto-invoice for equipment rental bookings</p>
                  </div>
                  <Switch id="auto-equipment" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="auto-events">Event Bookings</Label>
                    <p className="text-sm text-gray-600">Generate invoices for event and meeting bookings</p>
                  </div>
                  <Switch id="auto-events" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="auto-reminders">Payment Reminders</Label>
                    <p className="text-sm text-gray-600">Send automatic payment reminder emails</p>
                  </div>
                  <Switch id="auto-reminders" defaultChecked />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payment Gateways */}
          <TabsContent value="gateways" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {paymentMethods.map((method) => (
                <Card key={method.name}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <method.icon className="h-5 w-5" />
                      {method.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Status</span>
                        <Badge variant={method.status === "Active" ? "default" : "secondary"}>{method.status}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Transactions</span>
                        <span className="font-medium">{method.transactions}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Revenue</span>
                        <span className="font-medium">{method.revenue.toLocaleString()}DH</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Payment Gateway Configuration</CardTitle>
                <CardDescription>Manage payment processing settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Credit Card Processing</h4>
                    <div className="space-y-2">
                      <Label htmlFor="stripe-key">Stripe API Key</Label>
                      <Input id="stripe-key" type="password" placeholder="sk_live_..." />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="processing-fee">Processing Fee (%)</Label>
                      <Input id="processing-fee" type="number" placeholder="2.9" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-medium">Mobile Payments</h4>
                    <div className="space-y-2">
                      <Label htmlFor="apple-pay">Apple Pay</Label>
                      <Switch id="apple-pay" defaultChecked />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="google-pay">Google Pay</Label>
                      <Switch id="google-pay" defaultChecked />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="maroc-pay">MarocPay</Label>
                      <Switch id="maroc-pay" />
                    </div>
                  </div>
                </div>
                <Dialog open={isPaymentGatewayOpen} onOpenChange={setIsPaymentGatewayOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Payment Gateway
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add Payment Gateway</DialogTitle>
                      <DialogDescription>Configure a new payment method</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="gateway-type">Gateway Type</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select gateway type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="stripe">Stripe</SelectItem>
                            <SelectItem value="paypal">PayPal</SelectItem>
                            <SelectItem value="square">Square</SelectItem>
                            <SelectItem value="maroc-pay">MarocPay</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="api-key">API Key</Label>
                        <Input id="api-key" type="password" placeholder="Enter API key" />
                      </div>
                      <div>
                        <Label htmlFor="webhook-url">Webhook URL</Label>
                        <Input id="webhook-url" placeholder="https://your-domain.com/webhook" />
                      </div>
                      <Button className="w-full">Configure Gateway</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
