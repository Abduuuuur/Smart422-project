"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  User,
  Calendar,
  DollarSign,
  Award,
  Edit,
  Download,
  CreditCard,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ArrowLeft,
  Crown,
  Star,
  Car,
  Utensils,
  Users,
  Target,
  Gift,
  Shield,
  RefreshCw,
  TrendingUp,
} from "lucide-react"
import Link from "next/link"

// Mock user data
const currentUser = {
  id: 1,
  name: "Nawfel Badou",
  email: "Nawfel.badou@gmail.com",
  phone: "+1 (555) 123-4567",
  address: "Rabat golf, Maroc",
  avatar: "/placeholder.svg?height=80&width=80",
  membershipType: "Gold",
  status: "active",
  startDate: "2023-01-15",
  endDate: "2024-01-15",
  paymentMethod: "Credit Card (**** 4567)",
  totalSpent: 2500,
  gamesPlayed: 45,
  memberSince: "2023-01-15",
}

// Mock payment history
const paymentHistory = [
  {
    id: 1,
    date: "2023-12-15",
    amount: 250,
    method: "Credit Card",
    status: "Paid",
    invoice: "INV-2023-12-001",
    description: "Monthly Gold Membership",
  },
  {
    id: 2,
    date: "2023-11-15",
    amount: 250,
    method: "Credit Card",
    status: "Paid",
    invoice: "INV-2023-11-001",
    description: "Monthly Gold Membership",
  },
  {
    id: 3,
    date: "2023-10-15",
    amount: 250,
    method: "Credit Card",
    status: "Paid",
    invoice: "INV-2023-10-001",
    description: "Monthly Gold Membership",
  },
  {
    id: 4,
    date: "2023-09-15",
    amount: 250,
    method: "Credit Card",
    status: "Paid",
    invoice: "INV-2023-09-001",
    description: "Monthly Gold Membership",
  },
  {
    id: 5,
    date: "2023-08-15",
    amount: 250,
    method: "Credit Card",
    status: "Paid",
    invoice: "INV-2023-08-001",
    description: "Monthly Gold Membership",
  },
]

// Membership benefits by type
const membershipBenefits = {
  Gold: [
    { icon: Clock, title: "Priority Tee Times", description: "Book premium time slots" },
    { icon: Car, title: "Complimentary Cart", description: "Free golf cart included" },
    { icon: Gift, title: "15% Pro Shop Discount", description: "Save on equipment and apparel" },
    { icon: Utensils, title: "Dining Privileges", description: "Access to clubhouse restaurant" },
    { icon: Users, title: "Guest Privileges", description: "Bring up to 3 guests" },
    { icon: Target, title: "Practice Range Access", description: "Unlimited driving range" },
  ],
  Silver: [
    { icon: Clock, title: "Standard Booking", description: "Regular tee time access" },
    { icon: Gift, title: "10% Pro Shop Discount", description: "Save on equipment and apparel" },
    { icon: Users, title: "Guest Privileges", description: "Bring up to 2 guests" },
    { icon: Target, title: "Practice Range Access", description: "Unlimited driving range" },
  ],
  Platinum: [
    { icon: Clock, title: "VIP Tee Times", description: "Exclusive premium slots" },
    { icon: Car, title: "Premium Cart Service", description: "Luxury golf cart included" },
    { icon: Gift, title: "20% Pro Shop Discount", description: "Maximum savings on all items" },
    { icon: Utensils, title: "VIP Dining Access", description: "Private dining room access" },
    { icon: Users, title: "Unlimited Guests", description: "Bring as many guests as you like" },
    { icon: Target, title: "Personal Training", description: "One-on-one golf instruction" },
    { icon: Crown, title: "Concierge Service", description: "Personal golf concierge" },
    { icon: Shield, title: "Tournament Priority", description: "Guaranteed tournament entry" },
  ],
}

export default function MembershipManagementPage() {
  const [isEditPreferencesOpen, setIsEditPreferencesOpen] = useState(false)
  const [isPaymentHistoryOpen, setIsPaymentHistoryOpen] = useState(false)

  const getMembershipColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "platinum":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "gold":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "silver":
        return "bg-gray-100 text-gray-800 border-gray-200"
      default:
        return "bg-blue-100 text-blue-800 border-blue-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "expired":
        return "bg-red-100 text-red-800 border-red-200"
      case "suspended":
        return "bg-amber-100 text-amber-800 border-amber-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return <CheckCircle className="w-4 h-4" />
      case "expired":
        return <XCircle className="w-4 h-4" />
      case "suspended":
        return <AlertTriangle className="w-4 h-4" />
      default:
        return null
    }
  }

  const getMembershipIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case "platinum":
        return <Crown className="w-6 h-6" />
      case "gold":
        return <Star className="w-6 h-6" />
      case "silver":
        return <Award className="w-6 h-6" />
      default:
        return <User className="w-6 h-6" />
    }
  }

  const calculateRemainingDays = () => {
    const endDate = new Date(currentUser.endDate)
    const today = new Date()
    const diffTime = endDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return Math.max(0, diffDays)
  }

  const remainingDays = calculateRemainingDays()
  const currentBenefits = membershipBenefits[currentUser.membershipType as keyof typeof membershipBenefits] || []

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-brown-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-emerald-100 sticky top-0 z-40">
        <div className="px-6 container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">

              <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
         <Users className="w-6 h-6 text-green-600"/>
         My Membership
        </h1>
        <p className="text-gray-600">Manage your membership and benefits</p>
    </div> 


            </div>
            
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Membership Overview */}
        <section>
          <h2 className="text-xl font-semibold text-emerald-600 mb-6">My Membership Overview</h2>
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="bg-gradient-to-r from-emerald-600 to-brown-700 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                      {getMembershipIcon(currentUser.membershipType)}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{currentUser.membershipType} Membership</h3>
                      <p className="text-emerald-100">Monthly Plan</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-2 mb-2">
                      {getStatusIcon(currentUser.status)}
                      <span className="text-lg font-semibold capitalize">{currentUser.status}</span>
                    </div>
                    <div className="text-emerald-100">Member since {currentUser.memberSince}</div>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <Calendar className="w-5 h-5 text-emerald-600" />
                      <span className="font-medium text-emerald-800">Start Date</span>
                    </div>
                    <div className="text-lg font-semibold text-gray-800">{currentUser.startDate}</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <Calendar className="w-5 h-5 text-emerald-600" />
                      <span className="font-medium text-emerald-800">End Date</span>
                    </div>
                    <div className="text-lg font-semibold text-gray-800">{currentUser.endDate}</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <Clock className="w-5 h-5 text-emerald-600" />
                      <span className="font-medium text-emerald-800">Remaining Days</span>
                    </div>
                    <div className="text-lg font-semibold text-gray-800">
                      {remainingDays} {remainingDays === 1 ? "day" : "days"}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <CreditCard className="w-5 h-5 text-emerald-600" />
                      <span className="font-medium text-emerald-800">Payment Method</span>
                    </div>
                    <div className="text-sm font-medium text-gray-800">{currentUser.paymentMethod}</div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 mt-6">
                  <Button className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Renew Membership
                  </Button>
                  <Button variant="outline" className="flex-1 border-emerald-200 text-emerald-700 hover:bg-emerald-50">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Upgrade Plan
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Membership Benefits */}
        <section>
          <h2 className="text-xl font-semibold text-emerald-800 mb-6">Membership Benefits</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-amber-500" />
                <span>Your {currentUser.membershipType} Benefits</span>
              </CardTitle>
              <CardDescription>Enjoy these exclusive perks with your current membership</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentBenefits.map((benefit, index) => {
                  const Icon = benefit.icon
                  return (
                    <div
                      key={index}
                      className="flex items-start space-x-3 p-4 rounded-lg border border-emerald-100 bg-emerald-50/50 hover:bg-emerald-50 transition-colors"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-medium text-emerald-800">{benefit.title}</h4>
                        <p className="text-sm text-emerald-600">{benefit.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Billing & Invoices */}
        <section>
          <h2 className="text-xl font-semibold text-emerald-800 mb-6">Billing & Invoices</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <DollarSign className="w-5 h-5 text-emerald-600" />
                <span>Recent Payments</span>
              </CardTitle>
              <CardDescription>Your payment history and invoices</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-emerald-100">
                      <th className="text-left py-3 px-4 font-medium text-emerald-800">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-emerald-800">Description</th>
                      <th className="text-left py-3 px-4 font-medium text-emerald-800">Amount</th>
                      <th className="text-left py-3 px-4 font-medium text-emerald-800">Method</th>
                      <th className="text-left py-3 px-4 font-medium text-emerald-800">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-emerald-800">Invoice</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paymentHistory.slice(0, 5).map((payment) => (
                      <tr key={payment.id} className="border-b border-emerald-50 hover:bg-emerald-25">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4 text-emerald-600" />
                            <span className="text-sm">{payment.date}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-800">{payment.description}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-medium text-emerald-800">{payment.amount} DH</span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <CreditCard className="w-4 h-4 text-emerald-600" />
                            <span className="text-sm">{payment.method}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            {payment.status}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <Button variant="ghost" size="sm">
                            <Download className="w-4 h-4 mr-2" />
                            {payment.invoice}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden space-y-4">
                {paymentHistory.slice(0, 5).map((payment) => (
                  <Card key={payment.id} className="border-emerald-200">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className="font-medium text-emerald-800">{payment.amount}DH</div>
                          <div className="text-sm text-emerald-600">{payment.date}</div>
                        </div>
                        <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          {payment.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-700 mb-2">{payment.description}</div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-sm text-emerald-600">
                          <CreditCard className="w-3 h-3" />
                          <span>{payment.method}</span>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Download className="w-3 h-3 mr-1" />
                          Invoice
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-6">
                <Dialog open={isPaymentHistoryOpen} onOpenChange={setIsPaymentHistoryOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-emerald-200 text-emerald-700 hover:bg-emerald-50">
                      View Full Payment History
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl">
                    <DialogHeader>
                      <DialogTitle>Complete Payment History</DialogTitle>
                      <DialogDescription>All your payments and invoices</DialogDescription>
                    </DialogHeader>
                    <div className="max-h-96 overflow-y-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-emerald-100">
                            <th className="text-left py-2 px-3 font-medium text-emerald-800">Date</th>
                            <th className="text-left py-2 px-3 font-medium text-emerald-800">Amount</th>
                            <th className="text-left py-2 px-3 font-medium text-emerald-800">Method</th>
                            <th className="text-left py-2 px-3 font-medium text-emerald-800">Invoice</th>
                          </tr>
                        </thead>
                        <tbody>
                          {paymentHistory.map((payment) => (
                            <tr key={payment.id} className="border-b border-emerald-50">
                              <td className="py-2 px-3 text-sm">{payment.date}</td>
                              <td className="py-2 px-3 text-sm font-medium">{payment.amount}DH</td>
                              <td className="py-2 px-3 text-sm">{payment.method}</td>
                              <td className="py-2 px-3">
                                <Button variant="ghost" size="sm">
                                  <Download className="w-3 h-3 mr-1" />
                                  {payment.invoice}
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Update Info / Cancel */}
        <section>
          <h2 className="text-xl font-semibold text-emerald-800 mb-6">Account Management</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Edit className="w-5 h-5 text-emerald-600" />
                  <span>Update Preferences</span>
                </CardTitle>
                <CardDescription>Modify your membership preferences and contact information</CardDescription>
              </CardHeader>
              <CardContent>
                <Dialog open={isEditPreferencesOpen} onOpenChange={setIsEditPreferencesOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Membership Preferences
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Edit Membership Preferences</DialogTitle>
                      <DialogDescription>Update your contact information and preferences</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="fullName">Full Name</Label>
                          <Input
                            id="fullName"
                            defaultValue={currentUser.name}
                            className="border-emerald-200 focus:border-emerald-500"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            defaultValue={currentUser.email}
                            className="border-emerald-200 focus:border-emerald-500"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            defaultValue={currentUser.phone}
                            className="border-emerald-200 focus:border-emerald-500"
                          />
                        </div>
                        <div>
                          <Label htmlFor="paymentMethod">Payment Method</Label>
                          <Select defaultValue="credit">
                            <SelectTrigger className="border-emerald-200 focus:border-emerald-500">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="credit">Credit Card</SelectItem>
                              <SelectItem value="debit">Debit Card</SelectItem>
                              <SelectItem value="bank">Bank Transfer</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="address">Address</Label>
                        <Textarea
                          id="address"
                          defaultValue={currentUser.address}
                          className="border-emerald-200 focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <Label htmlFor="notifications">Email Notifications</Label>
                        <div className="space-y-2 mt-2">
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" defaultChecked className="rounded border-emerald-300" />
                            <span className="text-sm">Membership renewal reminders</span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" defaultChecked className="rounded border-emerald-300" />
                            <span className="text-sm">Special offers and promotions</span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" className="rounded border-emerald-300" />
                            <span className="text-sm">Tournament announcements</span>
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2 pt-4">
                      <Button
                        className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700"
                        onClick={() => setIsEditPreferencesOpen(false)}
                      >
                        Save Changes
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setIsEditPreferencesOpen(false)}
                        className="border-emerald-200"
                      >
                        Cancel
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>

            <Card className="border-red-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-red-700">
                  <XCircle className="w-5 h-5" />
                  <span>Cancel Membership</span>
                </CardTitle>
                <CardDescription>Permanently cancel your membership (this action cannot be undone)</CardDescription>
              </CardHeader>
              <CardContent>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline" className="w-full border-red-200 text-red-700 hover:bg-red-50">
                      <XCircle className="w-4 h-4 mr-2" />
                      Cancel Membership
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Cancel Membership</AlertDialogTitle>
                      <AlertDialogDescription>
                        Are you sure you want to cancel your {currentUser.membershipType} membership? This action cannot
                        be undone and you will lose access to all membership benefits immediately.
                        <br />
                        <br />
                        <strong>You will lose:</strong>
                        <ul className="list-disc list-inside mt-2 space-y-1">
                          <li>Priority tee time booking</li>
                          <li>Pro shop discounts</li>
                          <li>Dining privileges</li>
                          <li>Guest privileges</li>
                          <li>All other membership benefits</li>
                        </ul>
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Keep My Membership</AlertDialogCancel>
                      <AlertDialogAction className="bg-red-600 hover:bg-red-700">
                        Yes, Cancel Membership
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Quick Stats */}
        <section>
          <h2 className="text-xl font-semibold text-emerald-800 mb-6">Your Golf Activity</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-emerald-800">{currentUser.gamesPlayed}</div>
                <div className="text-sm text-emerald-600">Games Played</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-emerald-800">{currentUser.totalSpent}DH</div>
                <div className="text-sm text-emerald-600">Total Spent</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-emerald-800">
                  {Math.floor(
                    (new Date().getTime() - new Date(currentUser.memberSince).getTime()) / (1000 * 60 * 60 * 24),
                  )}
                </div>
                <div className="text-sm text-emerald-600">Days as Member</div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  )
}
