"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Users,
  CalendarIcon,
  Clock,
  Plane,
  BarChart3,
  Plus,
  Download,
  Search,
  Eye,
  Edit,
  Archive,
  Check,
  X,
  Phone,
  Mail,
  TrendingUp,
  UserCheck,
  Timer,
} from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

// Mock data
const collaborators = [
  {
    id: 1,
    name: "Mohamed ansari",
    role: "Superintendent",
    department: "Greenkeeping",
    email: "mohamed.ansari@golf.com",
    phone: "+212 6 12 34 56 78",
    status: "Active",
    startDate: "2020-03-15",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 2,
    name: "abderrazzaq Jalil",
    role: "Groundkeeper",
    department: "Greenkeeping",
    email: "abderrazzaq.jalil@golf.com",
    phone: "+212 6 23 45 67 89",
    status: "Active",
    startDate: "2021-06-10",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 3,
    name: "Badou nawfal",
    role: "Equipment Mechanic",
    department: "Maintenance",
    email: "badou.nawfel@golf.com",
    phone: "+212 6 34 56 78 90",
    status: "On Leave",
    startDate: "2019-09-20",
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

const schedules = [
  {
    id: 1,
    staffId: 1,
    name: "Badou Nawfel",
    monday: "06:00-14:00",
    tuesday: "06:00-14:00",
    wednesday: "06:00-14:00",
    thursday: "06:00-14:00",
    friday: "06:00-14:00",
    saturday: "Off",
    sunday: "Off",
  },
  {
    id: 2,
    staffId: 2,
    name: "Ali Alaoui",
    monday: "07:00-15:00",
    tuesday: "07:00-15:00",
    wednesday: "Off",
    thursday: "07:00-15:00",
    friday: "07:00-15:00",
    saturday: "08:00-12:00",
    sunday: "Off",
  },
  {
    id: 3,
    staffId: 3,
    name: "Jalil abderrazzaq",
    monday: "08:00-16:00",
    tuesday: "08:00-16:00",
    wednesday: "08:00-16:00",
    thursday: "08:00-16:00",
    friday: "08:00-16:00",
    saturday: "Off",
    sunday: "Off",
  },
]

const attendance = [
  {
    id: 1,
    staffId: 1,
    name: "Ali Alaoui",
    date: "2024-01-15",
    clockIn: "06:05",
    clockOut: "14:10",
    hoursWorked: "8h 05m",
    status: "Present",
    overtime: false,
  },
  {
    id: 2,
    staffId: 2,
    name: "Mohamed Salah",
    date: "2024-01-15",
    clockIn: "07:15",
    clockOut: "15:00",
    hoursWorked: "7h 45m",
    status: "Late",
    overtime: false,
  },
  {
    id: 3,
    staffId: 3,
    name: "Badou Nawfel",
    date: "2024-01-15",
    clockIn: "-",
    clockOut: "-",
    hoursWorked: "0h",
    status: "Absent",
    overtime: false,
  },
]

const leaveRequests = [
  {
    id: 1,
    staffId: 1,
    name: "Abderrazzaq Jalil",
    type: "Annual Leave",
    startDate: "2024-02-05",
    endDate: "2024-02-09",
    days: 5,
    status: "Pending",
    reason: "Family vacation",
    submittedDate: "2024-01-10",
  },
  {
    id: 2,
    staffId: 2,
    name: "Mohamed ali",
    type: "Sick Leave",
    startDate: "2024-01-20",
    endDate: "2024-01-22",
    days: 3,
    status: "Approved",
    reason: "Medical appointment",
    submittedDate: "2024-01-18",
  },
  {
    id: 3,
    staffId: 4,
    name: "Imane zaimi",
    type: "Personal Leave",
    startDate: "2024-01-25",
    endDate: "2024-01-25",
    days: 1,
    status: "Pending",
    reason: "Personal matters",
    submittedDate: "2024-01-12",
  },
]

const leaveBalances = [
  {
    staffId: 1,
    name: "hicham bezioui",
    totalDays: 25,
    takenDays: 8,
    pendingDays: 5,
    remainingDays: 12,
  },
  {
    staffId: 2,
    name: "samir bara",
    totalDays: 25,
    takenDays: 12,
    pendingDays: 0,
    remainingDays: 13,
  },
  {
    staffId: 3,
    name: "issam baraka",
    totalDays: 25,
    takenDays: 15,
    pendingDays: 0,
    remainingDays: 10,
  },
]

export default function HRManagementPage() {
  const [selectedDepartment, setSelectedDepartment] = useState<string>("all")
  const [selectedRole, setSelectedRole] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [date, setDate] = useState<Date>()

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Active</Badge>
      case "On Leave":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">On Leave</Badge>
      case "Inactive":
        return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-200">Inactive</Badge>
      case "Present":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Present</Badge>
      case "Late":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">Late</Badge>
      case "Absent":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-200">Absent</Badge>
      case "Pending":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">Pending</Badge>
      case "Approved":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Approved</Badge>
      case "Refused":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-200">Refused</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const filteredCollaborators = collaborators.filter((collaborator) => {
    const matchesSearch =
      collaborator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      collaborator.role.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = selectedDepartment === "all" || collaborator.department === selectedDepartment
    const matchesRole = selectedRole === "all" || collaborator.role === selectedRole
    const matchesStatus = selectedStatus === "all" || collaborator.status === selectedStatus
    return matchesSearch && matchesDepartment && matchesRole && matchesStatus
  })

  return (
    <div className="min-h-screen ">
      {/* Top Navigation */}
      <div className="bg-white border-b border-green-100 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Users className="w-6 h-6 text-green-600"/>
                HR Management
              </h1>
              <p className="text-gray-600 mt-1">Gestion complète des ressources humaines</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                <Plus className="w-4 h-4 mr-2" />
                Add Staff
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Total Staff</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900">5</div>
              <p className="text-xs text-blue-600 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +1 this month
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-700">Present Today</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-900">4</div>
              <p className="text-xs text-green-600 flex items-center gap-1">
                <UserCheck className="w-3 h-3" />
                80% attendance
              </p>
            </CardContent>
          </Card>

          <Card className="border-yellow-200 bg-gradient-to-br from-yellow-50 to-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-yellow-700">On Leave</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-900">1</div>
              <p className="text-xs text-yellow-600 flex items-center gap-1">
                <Plane className="w-3 h-3" />
                Pierre Leroy
              </p>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-purple-700">Avg. Weekly Hours</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-900">38.5h</div>
              <p className="text-xs text-purple-600 flex items-center gap-1">
                <Timer className="w-3 h-3" />
                This week
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="collaborators" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-green-50 border border-green-200">
            <TabsTrigger
              value="collaborators"
              className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <Users className="w-4 h-4 mr-2" />
              Staff
            </TabsTrigger>
            <TabsTrigger value="schedules" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <CalendarIcon className="w-4 h-4 mr-2" />
              Schedules
            </TabsTrigger>
            <TabsTrigger value="attendance" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <Clock className="w-4 h-4 mr-2" />
              Attendance
            </TabsTrigger>
            <TabsTrigger value="leave" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <Plane className="w-4 h-4 mr-2" />
              Leave
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Collaborators Tab */}
          <TabsContent value="collaborators" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-green-600" />
                      Staff Directory
                    </CardTitle>
                    <CardDescription>Manage all staff members and their information</CardDescription>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        placeholder="Search staff..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                    <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Departments</SelectItem>
                        <SelectItem value="Greenkeeping">Greenkeeping</SelectItem>
                        <SelectItem value="Maintenance">Maintenance</SelectItem>
                        <SelectItem value="Operations">Operations</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={selectedRole} onValueChange={setSelectedRole}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Roles</SelectItem>
                        <SelectItem value="Superintendent">Superintendent</SelectItem>
                        <SelectItem value="Groundkeeper">Groundkeeper</SelectItem>
                        <SelectItem value="Equipment Mechanic">Mechanic</SelectItem>
                        <SelectItem value="Pro Shop Manager">Manager</SelectItem>
                        <SelectItem value="Cart Attendant">Attendant</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="On Leave">On Leave</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Staff Member</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Start Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCollaborators.map((collaborator) => (
                      <TableRow key={collaborator.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                              <span className="text-green-600 font-medium text-sm">
                                {collaborator.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </span>
                            </div>
                            <div>
                              <div className="font-medium">{collaborator.name}</div>
                              <div className="text-sm text-gray-500">{collaborator.email}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{collaborator.role}</TableCell>
                        <TableCell>{collaborator.department}</TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-sm">
                              <Phone className="w-3 h-3 text-gray-400" />
                              {collaborator.phone}
                            </div>
                            <div className="flex items-center gap-1 text-sm">
                              <Mail className="w-3 h-3 text-gray-400" />
                              {collaborator.email}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(collaborator.status)}</TableCell>
                        <TableCell>{collaborator.startDate}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Archive className="w-4 h-4" />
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

          {/* Schedules Tab */}
          <TabsContent value="schedules" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <CalendarIcon className="w-5 h-5 text-green-600" />
                      Work Schedules
                    </CardTitle>
                    <CardDescription>Manage weekly schedules for all staff members</CardDescription>
                  </div>
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Update Schedule
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-48">Staff Member</TableHead>
                        <TableHead className="text-center">Monday</TableHead>
                        <TableHead className="text-center">Tuesday</TableHead>
                        <TableHead className="text-center">Wednesday</TableHead>
                        <TableHead className="text-center">Thursday</TableHead>
                        <TableHead className="text-center">Friday</TableHead>
                        <TableHead className="text-center">Saturday</TableHead>
                        <TableHead className="text-center">Sunday</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {schedules.map((schedule) => (
                        <TableRow key={schedule.id}>
                          <TableCell className="font-medium">{schedule.name}</TableCell>
                          <TableCell className="text-center">
                            <span
                              className={`px-2 py-1 rounded text-xs ${
                                schedule.monday === "Off" ? "bg-gray-100 text-gray-600" : "bg-green-100 text-green-800"
                              }`}
                            >
                              {schedule.monday}
                            </span>
                          </TableCell>
                          <TableCell className="text-center">
                            <span
                              className={`px-2 py-1 rounded text-xs ${
                                schedule.tuesday === "Off" ? "bg-gray-100 text-gray-600" : "bg-green-100 text-green-800"
                              }`}
                            >
                              {schedule.tuesday}
                            </span>
                          </TableCell>
                          <TableCell className="text-center">
                            <span
                              className={`px-2 py-1 rounded text-xs ${
                                schedule.wednesday === "Off" ? "bg-gray-100 text-gray-600" : "bg-green-100 text-green-800"
                              }`}
                            >
                              {schedule.wednesday}
                            </span>
                          </TableCell>
                          <TableCell className="text-center">
                            <span
                              className={`px-2 py-1 rounded text-xs ${
                                schedule.thursday === "Off" ? "bg-gray-100 text-gray-600" : "bg-green-100 text-green-800"
                              }`}
                            >
                              {schedule.thursday}
                            </span>
                          </TableCell>
                          <TableCell className="text-center">
                            <span
                              className={`px-2 py-1 rounded text-xs ${
                                schedule.friday === "Off" ? "bg-gray-100 text-gray-600" : "bg-green-100 text-green-800"
                              }`}
                            >
                              {schedule.friday}
                            </span>
                          </TableCell>
                          <TableCell className="text-center">
                            <span
                              className={`px-2 py-1 rounded text-xs ${
                                schedule.saturday === "Off" ? "bg-gray-100 text-gray-600" : "bg-green-100 text-green-800"
                              }`}
                            >
                              {schedule.saturday}
                            </span>
                          </TableCell>
                          <TableCell className="text-center">
                            <span
                              className={`px-2 py-1 rounded text-xs ${
                                schedule.sunday === "Off" ? "bg-gray-100 text-gray-600" : "bg-green-100 text-green-800"
                              }`}
                            >
                              {schedule.sunday}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Attendance Tab */}
          <TabsContent value="attendance" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-green-600" />
                      Time Tracking & Attendance
                    </CardTitle>
                    <CardDescription>Monitor daily attendance and working hours</CardDescription>
                  </div>
                  <div className="flex items-center gap-3">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn("w-40 justify-start text-left font-normal", !date && "text-muted-foreground")}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {date ? format(date, "PPP") : <span>Select date</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                      </PopoverContent>
                    </Popover>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export Report
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Staff Member</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Clock In</TableHead>
                      <TableHead>Clock Out</TableHead>
                      <TableHead>Hours Worked</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Overtime</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attendance.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell className="font-medium">{record.name}</TableCell>
                        <TableCell>{record.date}</TableCell>
                        <TableCell>{record.clockIn}</TableCell>
                        <TableCell>{record.clockOut}</TableCell>
                        <TableCell className="font-medium">{record.hoursWorked}</TableCell>
                        <TableCell>{getStatusBadge(record.status)}</TableCell>
                        <TableCell>
                          {record.overtime ? (
                            <Badge className="bg-orange-100 text-orange-800">Overtime</Badge>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-green-700">Present Today</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-900">4/5</div>
                  <p className="text-xs text-green-600">80% attendance</p>
                </CardContent>
              </Card>

              <Card className="border-red-200 bg-gradient-to-br from-red-50 to-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-red-700">Absent</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-900">1</div>
                  <p className="text-xs text-red-600">Pierre Leroy</p>
                </CardContent>
              </Card>

              <Card className="border-yellow-200 bg-gradient-to-br from-yellow-50 to-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-yellow-700">Late Arrivals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-yellow-900">1</div>
                  <p className="text-xs text-yellow-600">Marie Dubois</p>
                </CardContent>
              </Card>

              <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-orange-700">Overtime</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-900">1</div>
                  <p className="text-xs text-orange-600">Sophie Bernard</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Leave Management Tab */}
          <TabsContent value="leave" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Leave Requests */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Plane className="w-5 h-5 text-green-600" />
                        Leave Requests
                      </CardTitle>
                      <CardDescription>Pending and recent leave requests</CardDescription>
                    </div>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      <Plus className="w-4 h-4 mr-2" />
                      New Request
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {leaveRequests.map((request) => (
                      <div key={request.id} className="border rounded-lg p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="font-medium">{request.name}</div>
                          {getStatusBadge(request.status)}
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <div className="text-gray-500">Type</div>
                            <div>{request.type}</div>
                          </div>
                          <div>
                            <div className="text-gray-500">Duration</div>
                            <div>{request.days} days</div>
                          </div>
                          <div>
                            <div className="text-gray-500">Start Date</div>
                            <div>{request.startDate}</div>
                          </div>
                          <div>
                            <div className="text-gray-500">End Date</div>
                            <div>{request.endDate}</div>
                          </div>
                        </div>
                        <div>
                          <div className="text-gray-500 text-sm">Reason</div>
                          <div className="text-sm">{request.reason}</div>
                        </div>
                        {request.status === "Pending" && (
                          <div className="flex items-center gap-2 pt-2">
                            <Button size="sm" className="bg-green-600 hover:bg-green-700 flex-1">
                              <Check className="w-4 h-4 mr-2" />
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-red-600 border-red-600 hover:bg-red-50 flex-1"
                            >
                              <X className="w-4 h-4 mr-2" />
                              Refuse
                            </Button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Leave Balances */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-green-600" />
                    Leave Balances
                  </CardTitle>
                  <CardDescription>Annual leave balance for all staff</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {leaveBalances.map((balance) => (
                      <div key={balance.staffId} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="font-medium">{balance.name}</div>
                          <div className="text-sm text-gray-500">
                            {balance.remainingDays}/{balance.totalDays} days left
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Progress</span>
                            <span>{Math.round((balance.takenDays / balance.totalDays) * 100)}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-green-600 h-2 rounded-full"
                              style={{ width: `${(balance.takenDays / balance.totalDays) * 100}%` }}
                            ></div>
                          </div>
                          <div className="grid grid-cols-3 gap-4 text-xs text-gray-600 mt-2">
                            <div>
                              <div>Taken: {balance.takenDays}</div>
                            </div>
                            <div>
                              <div>Pending: {balance.pendingDays}</div>
                            </div>
                            <div>
                              <div>Remaining: {balance.remainingDays}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-green-600" />
                    Department Overview
                  </CardTitle>
                  <CardDescription>Staff distribution by department</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">Greenkeeping</div>
                        <div className="text-sm text-gray-500">2 staff members</div>
                      </div>
                      <div className="text-2xl font-bold text-green-600">40%</div>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">Operations</div>
                        <div className="text-sm text-gray-500">2 staff members</div>
                      </div>
                      <div className="text-2xl font-bold text-blue-600">40%</div>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">Maintenance</div>
                        <div className="text-sm text-gray-500">1 staff member</div>
                      </div>
                      <div className="text-2xl font-bold text-purple-600">20%</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-green-600" />
                    Weekly Performance
                  </CardTitle>
                  <CardDescription>Average hours and attendance metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="text-center p-4 border rounded-lg">
                      <div className="text-3xl font-bold text-blue-600 mb-2">38.5h</div>
                      <div className="text-sm text-gray-600">Average Weekly Hours</div>
                      <div className="text-xs text-gray-500 mt-1">+2.5h from last week</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 border rounded-lg">
                        <div className="text-2xl font-bold text-green-600">94%</div>
                        <div className="text-xs text-gray-600">Attendance Rate</div>
                      </div>
                      <div className="text-center p-3 border rounded-lg">
                        <div className="text-2xl font-bold text-orange-600">6%</div>
                        <div className="text-xs text-gray-600">Overtime Rate</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Most Active Department</span>
                        <span className="font-medium">Operations</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Peak Hours</span>
                        <span className="font-medium">8:00 - 12:00</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Leave Usage</span>
                        <span className="font-medium">32%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Additional Analytics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-green-700">Employee Satisfaction</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-900">4.2/5</div>
                  <p className="text-xs text-green-600">Based on recent surveys</p>
                </CardContent>
              </Card>

              <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-blue-700">Training Completion</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-900">87%</div>
                  <p className="text-xs text-blue-600">Safety training up to date</p>
                </CardContent>
              </Card>

              <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-purple-700">Retention Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-purple-900">92%</div>
                  <p className="text-xs text-purple-600">12-month retention</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
