"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  ArrowLeft,
  Search,
  Filter,
  ShoppingBag,
  Receipt,
  Truck,
  Download,
  Eye,
  Package,
  Calendar,
  DollarSign,
  CheckCircle,
  Clock,
  XCircle,
  Star,
  Shirt,
  Target,
} from "lucide-react"
import Link from "next/link"

// Mock data for proshop products
const mockProducts = [
  {
    id: 1,
    name: "TaylorMade Driver",
    category: "equipment",
    price: 499.99,
    image: "/placeholder.svg?height=200&width=200",
    availability: "in-stock",
    rating: 4.8,
    description:
      "Professional grade driver with advanced aerodynamics and adjustable loft settings. Perfect for improving distance and accuracy off the tee.",
    features: ["Adjustable Loft", "Carbon Crown", "Speed Injection Technology"],
    brand: "TaylorMade",
  },
  {
    id: 2,
    name: "Nike Golf Polo",
    category: "apparel",
    price: 89.99,
    image: "/placeholder.svg?height=200&width=200",
    availability: "in-stock",
    rating: 4.5,
    description: "Premium moisture-wicking polo shirt with UV protection. Available in multiple colors and sizes.",
    features: ["Moisture-Wicking", "UV Protection", "Breathable Fabric"],
    brand: "Nike",
  },
  {
    id: 3,
    name: "Callaway Golf Glove",
    category: "accessories",
    price: 24.99,
    image: "/placeholder.svg?height=200&width=200",
    availability: "low-stock",
    rating: 4.6,
    description: "Premium leather golf glove with enhanced grip and durability. Cabretta leather construction.",
    features: ["Cabretta Leather", "Enhanced Grip", "Durable Construction"],
    brand: "Callaway",
  },
  {
    id: 4,
    name: "Titleist Pro V1 Golf Balls",
    category: "equipment",
    price: 54.99,
    image: "/placeholder.svg?height=200&width=200",
    availability: "in-stock",
    rating: 4.9,
    description: "Tour-proven golf balls with exceptional distance and control. Preferred by professionals worldwide.",
    features: ["Tour Performance", "Exceptional Distance", "Superior Control"],
    brand: "Titleist",
  },
  {
    id: 5,
    name: "Adidas Golf Shoes",
    category: "apparel",
    price: 149.99,
    image: "/placeholder.svg?height=200&width=200",
    availability: "out-of-stock",
    rating: 4.4,
    description:
      "Waterproof golf shoes with advanced traction and comfort technology. Perfect for all weather conditions.",
    features: ["Waterproof", "Advanced Traction", "All-Day Comfort"],
    brand: "Adidas",
  },
  {
    id: 6,
    name: "Ping Golf Bag",
    category: "accessories",
    price: 299.99,
    image: "/placeholder.svg?height=200&width=200",
    availability: "in-stock",
    rating: 4.7,
    description:
      "Lightweight stand bag with multiple pockets and comfortable dual straps. Perfect for walking the course.",
    features: ["Lightweight Design", "Multiple Pockets", "Comfortable Straps"],
    brand: "Ping",
  },
]

// Mock data for user orders
const mockOrders = [
  {
    id: "ORD-2024-001",
    date: "2024-01-15",
    items: [
      { name: "Nike Golf Polo", quantity: 2, price: 89.99 },
      { name: "Callaway Golf Glove", quantity: 1, price: 24.99 },
    ],
    total: 204.97,
    status: "delivered",
    trackingNumber: "TRK123456789",
    estimatedDelivery: "2024-01-18",
    actualDelivery: "2024-01-17",
  },
  {
    id: "ORD-2024-002",
    date: "2024-01-20",
    items: [{ name: "TaylorMade Driver", quantity: 1, price: 499.99 }],
    total: 499.99,
    status: "shipped",
    trackingNumber: "TRK987654321",
    estimatedDelivery: "2024-01-25",
    actualDelivery: null,
  },
  {
    id: "ORD-2024-003",
    date: "2024-01-22",
    items: [
      { name: "Titleist Pro V1 Golf Balls", quantity: 2, price: 54.99 },
      { name: "Ping Golf Bag", quantity: 1, price: 299.99 },
    ],
    total: 409.97,
    status: "confirmed",
    trackingNumber: "TRK456789123",
    estimatedDelivery: "2024-01-28",
    actualDelivery: null,
  },
  {
    id: "ORD-2023-045",
    date: "2023-12-10",
    items: [{ name: "Adidas Golf Shoes", quantity: 1, price: 149.99 }],
    total: 149.99,
    status: "canceled",
    trackingNumber: null,
    estimatedDelivery: null,
    actualDelivery: null,
  },
]

// Mock data for receipts
const mockReceipts = [
  {
    id: "RCP-2024-001",
    orderId: "ORD-2024-001",
    date: "2024-01-15",
    total: 204.97,
    tax: 16.4,
    subtotal: 188.57,
    items: 3,
    downloadUrl: "receipt-001.pdf",
  },
  {
    id: "RCP-2024-002",
    orderId: "ORD-2024-002",
    date: "2024-01-20",
    total: 499.99,
    tax: 40.0,
    subtotal: 459.99,
    items: 1,
    downloadUrl: "receipt-002.pdf",
  },
  {
    id: "RCP-2024-003",
    orderId: "ORD-2024-003",
    date: "2024-01-22",
    total: 409.97,
    tax: 32.8,
    subtotal: 377.17,
    items: 3,
    downloadUrl: "receipt-003.pdf",
  },
]

const categories = [
  { value: "all", label: "All Categories", icon: ShoppingBag },
  { value: "equipment", label: "Equipment", icon: Target },
  { value: "apparel", label: "Apparel", icon: Shirt },
  { value: "accessories", label: "Accessories", icon: Package },
]

const availabilityOptions = [
  { value: "all", label: "All Availability" },
  { value: "in-stock", label: "In Stock" },
  { value: "low-stock", label: "Low Stock" },
  { value: "out-of-stock", label: "Out of Stock" },
]

export default function ProshopManagementPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [availabilityFilter, setAvailabilityFilter] = useState("all")
  const [priceRange, setPriceRange] = useState("all")
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [isProductDetailsOpen, setIsProductDetailsOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<any>(null)
  const [isOrderDetailsOpen, setIsOrderDetailsOpen] = useState(false)

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "in-stock":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "low-stock":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "out-of-stock":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getOrderStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "shipped":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "confirmed":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "canceled":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getOrderStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return <CheckCircle className="w-3 h-3" />
      case "shipped":
        return <Truck className="w-3 h-3" />
      case "confirmed":
        return <Clock className="w-3 h-3" />
      case "canceled":
        return <XCircle className="w-3 h-3" />
      default:
        return null
    }
  }

  const getCategoryIcon = (category: string) => {
    const categoryInfo = categories.find((c) => c.value === category)
    return categoryInfo ? categoryInfo.icon : ShoppingBag
  }

  const filteredProducts = mockProducts.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter
    const matchesAvailability = availabilityFilter === "all" || product.availability === availabilityFilter

    let matchesPrice = true
    if (priceRange !== "all") {
      const price = product.price
      switch (priceRange) {
        case "under-50":
          matchesPrice = price < 50
          break
        case "50-100":
          matchesPrice = price >= 50 && price <= 100
          break
        case "100-300":
          matchesPrice = price > 100 && price <= 300
          break
        case "over-300":
          matchesPrice = price > 300
          break
      }
    }

    return matchesSearch && matchesCategory && matchesAvailability && matchesPrice
  })

  const handleViewProduct = (product: any) => {
    setSelectedProduct(product)
    setIsProductDetailsOpen(true)
  }

  const handleViewOrder = (order: any) => {
    setSelectedOrder(order)
    setIsOrderDetailsOpen(true)
  }

  const getTrackingProgress = (status: string) => {
    switch (status.toLowerCase()) {
      case "confirmed":
        return 33
      case "shipped":
        return 66
      case "delivered":
        return 100
      default:
        return 0
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-brown-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-emerald-100 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="px-2 flex items-center space-x-4">
              
              <div>
                <h1 className="text-2xl font-bold text-emerald-800">Proshop Management</h1>
                <p className="text-sm text-emerald-600">Browse products, track orders, and manage purchases</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Badge className="bg-emerald-100 text-emerald-800">
                <ShoppingBag className="w-3 h-3 mr-1" />
                {mockProducts.length} Products
              </Badge>
              <Badge className="bg-amber-100 text-amber-800">
                <Package className="w-3 h-3 mr-1" />
                {mockOrders.length} Orders
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="browse" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="browse" className="flex items-center space-x-2">
              <ShoppingBag className="w-4 h-4" />
              <span>Browse Items</span>
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center space-x-2">
              <Package className="w-4 h-4" />
              <span>My Orders</span>
            </TabsTrigger>
            <TabsTrigger value="receipts" className="flex items-center space-x-2">
              <Receipt className="w-4 h-4" />
              <span>Receipts & Invoices</span>
            </TabsTrigger>
            <TabsTrigger value="tracking" className="flex items-center space-x-2">
              <Truck className="w-4 h-4" />
              <span>Order Tracking</span>
            </TabsTrigger>
          </TabsList>

          {/* Browse Items Tab */}
          <TabsContent value="browse" className="space-y-6">
            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Filter className="w-5 h-5 text-emerald-600" />
                  <span>Filters & Search</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <Label htmlFor="search">Search Products</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-emerald-500 w-4 h-4" />
                      <Input
                        id="search"
                        placeholder="Search by name or brand"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 border-emerald-200 focus:border-emerald-500"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                      <SelectTrigger className="border-emerald-200 focus:border-emerald-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.value} value={category.value}>
                            {category.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="availability">Availability</Label>
                    <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                      <SelectTrigger className="border-emerald-200 focus:border-emerald-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {availabilityOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="price">Price Range</Label>
                    <Select value={priceRange} onValueChange={setPriceRange}>
                      <SelectTrigger className="border-emerald-200 focus:border-emerald-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Prices</SelectItem>
                        <SelectItem value="under-50">Under $50</SelectItem>
                        <SelectItem value="50-100">$50 - $100</SelectItem>
                        <SelectItem value="100-300">$100 - $300</SelectItem>
                        <SelectItem value="over-300">Over $300</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Products Grid */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-emerald-600" />
                  <span>Featured Products</span>
                </CardTitle>
                <CardDescription>Browse our premium golf equipment and apparel</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => {
                    const CategoryIcon = getCategoryIcon(product.category)
                    return (
                      <Card
                        key={product.id}
                        className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-emerald-200"
                      >
                        <div className="relative">
                          <img
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            className="w-full h-48 object-cover"
                          />
                          <div className="absolute top-4 right-4">
                            <Badge className={getAvailabilityColor(product.availability)}>
                              {product.availability.replace("-", " ")}
                            </Badge>
                          </div>
                          <div className="absolute top-4 left-4">
                            <div className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center">
                              <CategoryIcon className="w-4 h-4 text-emerald-600" />
                            </div>
                          </div>
                        </div>
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-semibold text-emerald-800">{product.name}</h3>
                            <div className="flex items-center space-x-1">
                              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                              <span className="text-sm text-amber-600">{product.rating}</span>
                            </div>
                          </div>
                          <p className="text-sm text-emerald-600 mb-3">{product.brand}</p>
                          <div className="flex items-center justify-between">
                            <div className="text-2xl font-bold text-emerald-800">${product.price.toFixed(2)}</div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleViewProduct(product)}
                              className="border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                            >
                              <Eye className="w-3 h-3 mr-1" />
                              View Item
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>

                {filteredProducts.length === 0 && (
                  <div className="text-center py-12">
                    <ShoppingBag className="w-16 h-16 mx-auto text-emerald-300 mb-4" />
                    <h3 className="text-lg font-semibold text-emerald-800 mb-2">No Products Found</h3>
                    <p className="text-emerald-600">Try adjusting your filters to see more products.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* My Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Package className="w-5 h-5 text-emerald-600" />
                  <span>My Orders</span>
                </CardTitle>
                <CardDescription>View your recent and past purchases</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-emerald-100">
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Order ID</th>
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Date</th>
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Items</th>
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Total</th>
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockOrders.map((order) => (
                        <tr key={order.id} className="border-b border-emerald-50 hover:bg-emerald-25">
                          <td className="py-3 px-4">
                            <span className="font-medium text-emerald-800">{order.id}</span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Calendar className="w-4 h-4 text-emerald-600" />
                              <span>{order.date}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div>
                              <div className="font-medium">{order.items.length} item(s)</div>
                              <div className="text-sm text-emerald-600">
                                {order.items[0].name}
                                {order.items.length > 1 && ` +${order.items.length - 1} more`}
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <DollarSign className="w-4 h-4 text-emerald-600" />
                              <span className="font-medium">${order.total.toFixed(2)}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <Badge className={getOrderStatusColor(order.status)}>
                              {getOrderStatusIcon(order.status)}
                              <span className="ml-1 capitalize">{order.status}</span>
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleViewOrder(order)}
                                className="text-emerald-700 hover:text-emerald-800"
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-emerald-700 hover:text-emerald-800">
                                <Download className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="md:hidden space-y-4">
                  {mockOrders.map((order) => (
                    <Card key={order.id} className="border-emerald-200">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h3 className="font-medium text-emerald-800">{order.id}</h3>
                            <p className="text-sm text-emerald-600">{order.date}</p>
                          </div>
                          <Badge className={getOrderStatusColor(order.status)}>
                            {getOrderStatusIcon(order.status)}
                            <span className="ml-1 capitalize">{order.status}</span>
                          </Badge>
                        </div>
                        <div className="space-y-2 mb-4">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-emerald-600">Items:</span>
                            <span>{order.items.length} item(s)</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-emerald-600">Total:</span>
                            <span className="font-medium">${order.total.toFixed(2)}</span>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 border-emerald-200 text-emerald-700"
                            onClick={() => handleViewOrder(order)}
                          >
                            <Eye className="w-3 h-3 mr-1" />
                            View Order
                          </Button>
                          <Button variant="outline" size="sm" className="border-emerald-200 text-emerald-700">
                            <Download className="w-3 h-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Receipts & Invoices Tab */}
          <TabsContent value="receipts" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Receipt className="w-5 h-5 text-emerald-600" />
                  <span>Receipts & Invoices</span>
                </CardTitle>
                <CardDescription>Download your purchase receipts and invoices</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockReceipts.map((receipt) => (
                    <Card key={receipt.id} className="border-emerald-200">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                              <Receipt className="w-6 h-6 text-emerald-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-emerald-800">{receipt.id}</h3>
                              <p className="text-sm text-emerald-600">Order: {receipt.orderId}</p>
                              <p className="text-sm text-emerald-600">{receipt.date}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-semibold text-emerald-800">${receipt.total.toFixed(2)}</div>
                            <div className="text-sm text-emerald-600">
                              {receipt.items} item(s) • Tax: ${receipt.tax.toFixed(2)}
                            </div>
                          </div>
                          <Button variant="outline" className="border-emerald-200 text-emerald-700 hover:bg-emerald-50">
                            <Download className="w-4 h-4 mr-2" />
                            Download PDF
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Order Tracking Tab */}
          <TabsContent value="tracking" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Truck className="w-5 h-5 text-emerald-600" />
                  <span>Order Tracking</span>
                </CardTitle>
                <CardDescription>Track your active orders and delivery status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {mockOrders
                    .filter((order) => order.status !== "delivered" && order.status !== "canceled")
                    .map((order) => (
                      <Card key={order.id} className="border-emerald-200">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <h3 className="font-medium text-emerald-800">{order.id}</h3>
                              <p className="text-sm text-emerald-600">
                                {order.items[0].name}
                                {order.items.length > 1 && ` +${order.items.length - 1} more`}
                              </p>
                            </div>
                            <div className="text-right">
                              <Badge className={getOrderStatusColor(order.status)}>
                                {getOrderStatusIcon(order.status)}
                                <span className="ml-1 capitalize">{order.status}</span>
                              </Badge>
                              {order.estimatedDelivery && (
                                <p className="text-sm text-emerald-600 mt-1">
                                  Est. delivery: {order.estimatedDelivery}
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Progress Bar */}
                          <div className="space-y-3">
                            <div className="flex items-center justify-between text-sm text-emerald-600">
                              <span>Confirmed</span>
                              <span>Shipped</span>
                              <span>Delivered</span>
                            </div>
                            <div className="relative">
                              <div className="w-full bg-emerald-100 rounded-full h-2">
                                <div
                                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-2 rounded-full transition-all duration-500"
                                  style={{ width: `${getTrackingProgress(order.status)}%` }}
                                ></div>
                              </div>
                              <div className="flex items-center justify-between mt-2">
                                <div
                                  className={`w-4 h-4 rounded-full ${
                                    getTrackingProgress(order.status) >= 33 ? "bg-emerald-500" : "bg-emerald-200"
                                  }`}
                                ></div>
                                <div
                                  className={`w-4 h-4 rounded-full ${
                                    getTrackingProgress(order.status) >= 66 ? "bg-emerald-500" : "bg-emerald-200"
                                  }`}
                                ></div>
                                <div
                                  className={`w-4 h-4 rounded-full ${
                                    getTrackingProgress(order.status) >= 100 ? "bg-emerald-500" : "bg-emerald-200"
                                  }`}
                                ></div>
                              </div>
                            </div>
                          </div>

                          {order.trackingNumber && (
                            <div className="mt-4 p-3 bg-emerald-50 rounded-lg">
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-emerald-800">Tracking Number:</span>
                                <span className="text-sm text-emerald-600">{order.trackingNumber}</span>
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}

                  {mockOrders.filter((order) => order.status !== "delivered" && order.status !== "canceled").length ===
                    0 && (
                    <div className="text-center py-12">
                      <Truck className="w-16 h-16 mx-auto text-emerald-300 mb-4" />
                      <h3 className="text-lg font-semibold text-emerald-800 mb-2">No Active Orders</h3>
                      <p className="text-emerald-600">You don't have any orders currently being tracked.</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Product Details Dialog */}
        <Dialog open={isProductDetailsOpen} onOpenChange={setIsProductDetailsOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Product Details</DialogTitle>
              <DialogDescription>Complete product information</DialogDescription>
            </DialogHeader>
            {selectedProduct && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <img
                      src={selectedProduct.image || "/placeholder.svg"}
                      alt={selectedProduct.name}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold text-emerald-800">{selectedProduct.name}</h3>
                      <p className="text-emerald-600">{selectedProduct.brand}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                          <span className="text-sm text-amber-600">{selectedProduct.rating}</span>
                        </div>
                        <Badge className={getAvailabilityColor(selectedProduct.availability)}>
                          {selectedProduct.availability.replace("-", " ")}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-emerald-800">${selectedProduct.price.toFixed(2)}</div>
                    <div>
                      <h4 className="font-semibold text-emerald-800 mb-2">Features:</h4>
                      <ul className="space-y-1">
                        {selectedProduct.features.map((feature: string, index: number) => (
                          <li key={index} className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-emerald-600" />
                            <span className="text-sm text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-emerald-800 mb-2">Description</h4>
                  <p className="text-gray-700">{selectedProduct.description}</p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Order Details Dialog */}
        <Dialog open={isOrderDetailsOpen} onOpenChange={setIsOrderDetailsOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Order Details</DialogTitle>
              <DialogDescription>Complete order information</DialogDescription>
            </DialogHeader>
            {selectedOrder && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-emerald-800">{selectedOrder.id}</h3>
                    <p className="text-emerald-600">Ordered on {selectedOrder.date}</p>
                  </div>
                  <Badge className={getOrderStatusColor(selectedOrder.status)}>
                    {getOrderStatusIcon(selectedOrder.status)}
                    <span className="ml-1 capitalize">{selectedOrder.status}</span>
                  </Badge>
                </div>

                <div>
                  <h4 className="font-semibold text-emerald-800 mb-3">Items Ordered</h4>
                  <div className="space-y-2">
                    {selectedOrder.items.map((item: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-emerald-50 rounded">
                        <div>
                          <span className="font-medium text-emerald-800">{item.name}</span>
                          <span className="text-sm text-emerald-600 ml-2">Qty: {item.quantity}</span>
                        </div>
                        <span className="font-medium text-emerald-800">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-emerald-100 pt-4">
                  <div className="flex items-center justify-between text-lg font-semibold text-emerald-800">
                    <span>Total:</span>
                    <span>${selectedOrder.total.toFixed(2)}</span>
                  </div>
                </div>

                {selectedOrder.trackingNumber && (
                  <div className="p-4 bg-emerald-50 rounded-lg">
                    <h4 className="font-semibold text-emerald-800 mb-2">Tracking Information</h4>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-emerald-600">Tracking Number:</span>
                        <span className="font-medium">{selectedOrder.trackingNumber}</span>
                      </div>
                      {selectedOrder.estimatedDelivery && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-emerald-600">Estimated Delivery:</span>
                          <span className="font-medium">{selectedOrder.estimatedDelivery}</span>
                        </div>
                      )}
                      {selectedOrder.actualDelivery && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-emerald-600">Delivered On:</span>
                          <span className="font-medium">{selectedOrder.actualDelivery}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
