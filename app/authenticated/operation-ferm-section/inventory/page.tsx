"use client"

import { useState, useMemo, SetStateAction } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Package,
  AlertTriangle,
  Plus,
  Edit,
  Download,
  Search,
  Filter,
  History,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

interface InventoryItem {
  id: number
  name: string
  category: string
  quantity: number
  minStock: number
  location: string
  supplier: string
  unit: string
  lastUpdated: string
  notes: string
}

// Sample data
const inventoryItems = [
  {
    id: 1,
    name: "Sprinkler Heads",
    category: "Irrigation",
    quantity: 45,
    minStock: 20,
    location: "Warehouse A-1",
    supplier: "IrrigationPro",
    unit: "pieces",
    lastUpdated: "2024-01-15",
    notes: "Standard pop-up sprinklers",
  },
  {
    id: 2,
    name: "Fertilizer NPK 20-20-20",
    category: "Maintenance",
    quantity: 8,
    minStock: 15,
    location: "Storage B-3",
    supplier: "GreenCorp",
    unit: "bags",
    lastUpdated: "2024-01-14",
    notes: "25kg bags, store in dry area",
  },
  {
    id: 3,
    name: "Safety Helmets",
    category: "Safety Gear",
    quantity: 25,
    minStock: 10,
    location: "Equipment Room",
    supplier: "SafetyFirst",
    unit: "pieces",
    lastUpdated: "2024-01-13",
    notes: "ANSI certified",
  },
  {
    id: 4,
    name: 'Irrigation Pipes 2"',
    category: "Irrigation",
    quantity: 2,
    minStock: 10,
    location: "Warehouse A-2",
    supplier: "PipeMaster",
    unit: "meters",
    lastUpdated: "2024-01-12",
    notes: "PVC pipes for main lines",
  },
  {
    id: 5,
    name: "Grass Seed Mix",
    category: "Maintenance",
    quantity: 35,
    minStock: 20,
    location: "Storage B-1",
    supplier: "TurfPro",
    unit: "kg",
    lastUpdated: "2024-01-11",
    notes: "Premium bentgrass mix",
  },
]

const stockHistory = [
  {
    id: 1,
    date: "2024-01-15",
    item: "Sprinkler Heads",
    quantity: 20,
    type: "entry",
    user: "John Doe",
    notes: "New shipment received",
  },
  {
    id: 2,
    date: "2024-01-14",
    item: "Fertilizer NPK 20-20-20",
    quantity: -5,
    type: "usage",
    user: "Mike Smith",
    notes: "Applied to greens 1-9",
  },
  {
    id: 3,
    date: "2024-01-13",
    item: "Safety Helmets",
    quantity: 10,
    type: "entry",
    user: "Sarah Johnson",
    notes: "Replacement order",
  },
  {
    id: 4,
    date: "2024-01-12",
    item: 'Irrigation Pipes 2"',
    quantity: -8,
    type: "usage",
    user: "Tom Wilson",
    notes: "Repair work on hole 15",
  },
  {
    id: 5,
    date: "2024-01-11",
    item: "Grass Seed Mix",
    quantity: 15,
    type: "entry",
    user: "John Doe",
    notes: "Spring preparation stock",
  },
]

const categories = ["All", "Irrigation", "Maintenance", "Safety Gear", "Tools", "Chemicals"]
const units = ["pieces", "kg", "liters", "meters", "bags", "boxes"]
const suppliers = ["IrrigationPro", "GreenCorp", "SafetyFirst", "PipeMaster", "TurfPro", "ToolMaster"]

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null)
  const [dateRange, setDateRange] = useState({ from: null, to: null })
  const [historyFilter, setHistoryFilter] = useState("")

  // New item form state
  const [newItem, setNewItem] = useState({
    name: "",
    category: "",
    quantity: "",
    minStock: "",
    location: "",
    supplier: "",
    unit: "",
    notes: "",
  })

  // Filter inventory items
  const filteredItems = useMemo(() => {
    return inventoryItems.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchTerm, selectedCategory])

  // Filter stock history
  const filteredHistory = useMemo(() => {
    return stockHistory.filter((entry) => {
      const matchesFilter =
        historyFilter === "" ||
        entry.item.toLowerCase().includes(historyFilter.toLowerCase()) ||
        entry.user.toLowerCase().includes(historyFilter.toLowerCase())
      return matchesFilter
    })
  }, [historyFilter])

  // Calculate stats
  const totalItems = inventoryItems.length
  const lowStockItems = inventoryItems.filter((item) => item.quantity <= item.minStock).length
  const outOfStockItems = inventoryItems.filter((item) => item.quantity === 0).length

  const handleAddItem = () => {
    console.log("Adding new item:", newItem)
    setNewItem({
      name: "",
      category: "",
      quantity: "",
      minStock: "",
      location: "",
      supplier: "",
      unit: "",
      notes: "",
    })
    setIsAddDialogOpen(false)
  }

  const handleEditItem = (item: SetStateAction<InventoryItem | null>) => {
    setEditingItem(item)
    setIsEditDialogOpen(true)
  }

  const handleUpdateItem = () => {
    console.log("Updating item:", editingItem)
    setIsEditDialogOpen(false)
    setEditingItem(null)
  }

  const getStockStatus = (quantity: number, minStock: number) => {
    if (quantity === 0) return { status: "Out of Stock", color: "bg-red-500" }
    if (quantity <= minStock) return { status: "Low Stock", color: "bg-yellow-500" }
    return { status: "In Stock", color: "bg-green-500" }
  }

  const getMovementIcon = (type: string) => {
    switch (type) {
      case "entry":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "usage":
        return <TrendingDown className="h-4 w-4 text-red-600" />
      case "discard":
        return <Minus className="h-4 w-4 text-gray-600" />
      default:
        return <History className="h-4 w-4 text-blue-600" />
    }
  }

  const breadcrumbItems = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Inventory", href: "/dashboard/inventory" },
  ]

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Inventory</h2>
          <p className="text-muted-foreground">Manage your golf course inventory and track stock movements</p>
        </div>
      </div>


      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalItems}</div>
            <p className="text-xs text-muted-foreground">Active inventory items</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{lowStockItems}</div>
            <p className="text-xs text-muted-foreground">Items below minimum threshold</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{outOfStockItems}</div>
            <p className="text-xs text-muted-foreground">Items requiring immediate restock</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Categories</CardTitle>
            <Filter className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{categories.length - 1}</div>
            <p className="text-xs text-muted-foreground">Different item categories</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="current-stock" className="space-y-4">
        <TabsList>
          <TabsTrigger value="current-stock">État de Stock</TabsTrigger>
          <TabsTrigger value="add-item">Add New Item</TabsTrigger>
          <TabsTrigger value="stock-history">Historique des Mouvements</TabsTrigger>
        </TabsList>

        {/* Current Stock Tab */}
        <TabsContent value="current-stock" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <CardTitle>Current Inventory</CardTitle>
                  <CardDescription>View and manage your current stock levels</CardDescription>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search items..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Inventory Table */}
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Item Name</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredItems.map((item) => {
                      const stockStatus = getStockStatus(item.quantity, item.minStock)
                      return (
                        <TableRow key={item.id}>
                          <TableCell className="font-medium">{item.name}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{item.category}</Badge>
                          </TableCell>
                          <TableCell>
                            {item.quantity} {item.unit}
                            {item.quantity <= item.minStock && (
                              <AlertTriangle className="inline h-4 w-4 ml-2 text-yellow-500" />
                            )}
                          </TableCell>
                          <TableCell>
                            <Badge className={cn("text-white", stockStatus.color)}>{stockStatus.status}</Badge>
                          </TableCell>
                          <TableCell>{item.location}</TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm" onClick={() => handleEditItem(item)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Add New Item Tab */}
        <TabsContent value="add-item" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Add New Inventory Item</CardTitle>
              <CardDescription>Add a new item to your inventory system</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="item-name">Item Name *</Label>
                  <Input
                    id="item-name"
                    value={newItem.name}
                    onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                    placeholder="Enter item name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={newItem.category}
                    onValueChange={(value) => setNewItem({ ...newItem, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.slice(1).map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quantity">Initial Quantity *</Label>
                  <Input
                    id="quantity"
                    type="number"
                    value={newItem.quantity}
                    onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="min-stock">Minimum Stock Level *</Label>
                  <Input
                    id="min-stock"
                    type="number"
                    value={newItem.minStock}
                    onChange={(e) => setNewItem({ ...newItem, minStock: e.target.value })}
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unit">Unit *</Label>
                  <Select value={newItem.unit} onValueChange={(value) => setNewItem({ ...newItem, unit: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select unit" />
                    </SelectTrigger>
                    <SelectContent>
                      {units.map((unit) => (
                        <SelectItem key={unit} value={unit}>
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="supplier">Supplier</Label>
                  <Select
                    value={newItem.supplier}
                    onValueChange={(value) => setNewItem({ ...newItem, supplier: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select supplier" />
                    </SelectTrigger>
                    <SelectContent>
                      {suppliers.map((supplier) => (
                        <SelectItem key={supplier} value={supplier}>
                          {supplier}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Storage Location *</Label>
                  <Input
                    id="location"
                    value={newItem.location}
                    onChange={(e) => setNewItem({ ...newItem, location: e.target.value })}
                    placeholder="e.g., Warehouse A-1"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={newItem.notes}
                  onChange={(e) => setNewItem({ ...newItem, notes: e.target.value })}
                  placeholder="Additional notes about this item..."
                  rows={3}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button
                  variant="outline"
                  onClick={() =>
                    setNewItem({
                      name: "",
                      category: "",
                      quantity: "",
                      minStock: "",
                      location: "",
                      supplier: "",
                      unit: "",
                      notes: "",
                    })
                  }
                >
                  Clear Form
                </Button>
                <Button onClick={handleAddItem}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Item
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Stock History Tab */}
        <TabsContent value="stock-history" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <CardTitle>Stock Movement History</CardTitle>
                  <CardDescription>Track all inventory transactions and movements</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export History
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {/* History Filters */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search history..."
                    value={historyFilter}
                    onChange={(e) => setHistoryFilter(e.target.value)}
                    className="pl-8"
                  />
                </div>
              </div>

              {/* History Table */}
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Item</TableHead>
                      <TableHead>Movement</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Notes</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredHistory.map((entry) => (
                      <TableRow key={entry.id}>
                        <TableCell>{format(new Date(entry.date), "MMM dd, yyyy")}</TableCell>
                        <TableCell className="font-medium">{entry.item}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getMovementIcon(entry.type)}
                            <Badge
                              variant={
                                entry.type === "entry"
                                  ? "default"
                                  : entry.type === "usage"
                                    ? "destructive"
                                    : "secondary"
                              }
                            >
                              {entry.type.charAt(0).toUpperCase() + entry.type.slice(1)}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell className={entry.quantity > 0 ? "text-green-600" : "text-red-600"}>
                          {entry.quantity > 0 ? "+" : ""}
                          {entry.quantity}
                        </TableCell>
                        <TableCell>{entry.user}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{entry.notes}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Item Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Inventory Item</DialogTitle>
            <DialogDescription>Update the details for this inventory item</DialogDescription>
          </DialogHeader>
          {editingItem && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-name">Item Name</Label>
                  <Input id="edit-name" defaultValue={editingItem.name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-category">Category</Label>
                  <Select defaultValue={editingItem.category}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.slice(1).map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-quantity">Quantity</Label>
                  <Input id="edit-quantity" type="number" defaultValue={editingItem.quantity} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-min-stock">Minimum Stock</Label>
                  <Input id="edit-min-stock" type="number" defaultValue={editingItem.minStock} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-location">Location</Label>
                  <Input id="edit-location" defaultValue={editingItem.location} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-supplier">Supplier</Label>
                  <Select defaultValue={editingItem.supplier}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {suppliers.map((supplier) => (
                        <SelectItem key={supplier} value={supplier}>
                          {supplier}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-notes">Notes</Label>
                <Textarea id="edit-notes" defaultValue={editingItem.notes} rows={3} />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateItem}>Update Item</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
