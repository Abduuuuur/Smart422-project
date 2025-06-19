"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Home, ChevronRight, Search, Plus, FileText, Clock, Users, Target, CalendarIcon, Plane } from "lucide-react"

export default function ProjectManagement() {
  const [activeTab, setActiveTab] = useState("active-projects")

  return (
    <div className="flex ">
      {/* Sidebar */}
      

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Gradient Border at Top */}

        {/* Top Bar with Breadcrumbs */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Target className="w-6 h-6 text-green-600"/>
                Project management
              </h1>
              <p className="text-gray-600 mt-1">Gestion complète des projets</p>
            </div>
          </div>
        </div>
        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Total Projects</p>
                      <p className="text-2xl font-bold text-gray-900">12</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <FileText className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Running Trials</p>
                      <p className="text-2xl font-bold text-gray-900">4</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Clock className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Pending Proposals</p>
                      <p className="text-2xl font-bold text-gray-900">3</p>
                    </div>
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <Target className="w-6 h-6 text-orange-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            {/* Tabs */}
            <Tabs defaultValue="active-projects" className="space-y-6">
              <TabsList className="bg-green-50 p-1 rounded-lg shadow-sm">
              <TabsTrigger
              value="active-projects"
              className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <Users className="w-4 h-4 mr-2" />
              Active projects
            </TabsTrigger>
            <TabsTrigger value="trials" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <CalendarIcon className="w-4 h-4 mr-2" />
              Trials
            </TabsTrigger>
            
            <TabsTrigger value="proposals" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <Plane className="w-4 h-4 mr-2" />
              Proposed projects
            </TabsTrigger>
              </TabsList>
              {/* Active Projects */}
              <TabsContent value="active-projects">
                <div className="space-y-6">
                  <Card className="bg-white shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-gray-900">Create New Project</h2>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input placeholder="Project Title" className="border-gray-200 focus:border-green-500" />
                        <Input type="date" placeholder="Start Date" className="border-gray-200 focus:border-green-500" />
                        <Input type="date" placeholder="End Date" className="border-gray-200 focus:border-green-500" />
                        <Input placeholder="Assigned Team" className="border-gray-200 focus:border-green-500" />
                        <Input placeholder="Budget Estimate" className="border-gray-200 focus:border-green-500" />
                        <Textarea placeholder="Project Objective" className="md:col-span-2 border-gray-200 focus:border-green-500" />
                      </div>
                      <Button className="mt-4 bg-green-600 hover:bg-green-700 text-white">
                        Create Project
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-gray-900">Active Projects</h2>
                      </div>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Team</TableHead>
                            <TableHead>Progress</TableHead>
                            <TableHead>Start</TableHead>
                            <TableHead>End</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell>AI Grass Monitoring</TableCell>
                            <TableCell>
                            </TableCell>
                            <TableCell>Tech Team</TableCell>
                            <TableCell>65%</TableCell>
                            <TableCell>2025-06-01</TableCell>
                            <TableCell>2025-07-30</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Trials */}
              <TabsContent value="trials">
                <Card className="bg-white shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-lg font-bold text-gray-900">Ongoing Trials</h2>
                    </div>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Trial Name</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Supervisor</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Start</TableHead>
                          <TableHead>End</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell>Sensor Soil Feedback</TableCell>
                          <TableCell>Technology</TableCell>
                          <TableCell>J. Bennis</TableCell>
                          <TableCell>
                          </TableCell>
                          <TableCell>2025-05-10</TableCell>
                          <TableCell>2025-06-25</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Proposed Projects */}
              <TabsContent value="proposals">
                <Card className="bg-white shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-lg font-bold text-gray-900">Proposed Projects</h2>
                    </div>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Title</TableHead>
                          <TableHead>Proposed By</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Summary</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell>Drone Mapping Upgrade</TableCell>
                          <TableCell>S. El Amrani</TableCell>
                          <TableCell>2025-06-10</TableCell>
                          <TableCell>Improve topography accuracy</TableCell>
                          <TableCell>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
