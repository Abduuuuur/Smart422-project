"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Eye, EyeOff, Mail, Lock, User, Building, Leaf, TrendingUp, ArrowLeft, Phone, MapPin } from "lucide-react"

type UserType = "greenkeeping" | "operations" | null

export default function RegisterPage() {
  const [userType, setUserType] = useState<UserType>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    courseName: "",
    position: "",
    experience: "",
    location: "",
    courseSize: "",
    budget: "",
    password: "",
    confirmPassword: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Registration attempt:", { userType, ...formData })
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const resetSelection = () => {
    setUserType(null)
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      courseName: "",
      position: "",
      experience: "",
      location: "",
      courseSize: "",
      budget: "",
      password: "",
      confirmPassword: "",
    })
  }

  // Selection Step
  if (!userType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex items-center justify-center p-4">
        <div className="w-full max-w-3xl mx-auto">
          <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-3xl font-bold text-gray-900 mb-2">Choose Your Path</CardTitle>
              <p className="text-l text-gray-600">Select the option that best describes your role</p>
            </CardHeader>
            <CardContent className="px-8 pb-8">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Greenkeeping Option */}
                <div
                  onClick={() => setUserType("greenkeeping")}
                  className="group cursor-pointer transform hover:scale-105 transition-all duration-300"
                >
                  <Card className="h-[500px] border-2 border-green-200 hover:border-green-500 hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-green-50 to-green-100">
                    <CardContent className="p-8 text-center h-full flex flex-col justify-between">
                      <div>
                        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-600 transition-colors duration-300">
                          <Leaf className="w-10 h-10 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Greenkeeping</h3>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                          Perfect for superintendents, groundskeepers, and maintenance professionals focused on course
                          conditions, turf management, and equipment maintenance.
                        </p>
                      </div>
                      <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-all duration-300">
                        Choose Greenkeeping
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {/* Operations Option */}
                <div
                  onClick={() => setUserType("operations")}
                  className="group cursor-pointer transform hover:scale-105 transition-all duration-300"
                >
                  <Card className="h-[500px] border-2 border-blue-200 hover:border-blue-500 hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-50 to-blue-100">
                    <CardContent className="p-8 text-center h-full flex flex-col justify-between">
                      <div>
                        <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                          <TrendingUp className="w-10 h-10 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Operations</h3>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                          Ideal for general managers, pro shop managers, and business professionals focused on revenue,
                          member management, and commercial operations.
                        </p>
                      </div>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all duration-300">
                        Choose Operations
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="text-center mt-8">
                <p className="text-gray-600 text-sm">
                  Already have an account?{" "}
                  <Link href="/login" className="text-green-600 hover:text-green-700 font-medium">
                    Sign in
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Form Step
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 items-center">
        {/* Left side - Image/Branding */}
        <div className="hidden lg:block">
          <div className="relative h-[600px] rounded-2xl overflow-hidden">
            <Image
              src="/placeholder.svg?height=700&width=600"
              alt="Golf course management"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <h2 className="text-3xl font-bold mb-2">
                {userType === "greenkeeping" ? "Greenkeeping Excellence" : "Operations Success"}
              </h2>
              <p className="text-green-100 mb-4">
                {userType === "greenkeeping"
                  ? "Advanced tools for course maintenance and turf management"
                  : "Comprehensive solutions for golf course business operations"}
              </p>
              <ul className="space-y-2 text-sm text-green-100">
                <li>✓ 30-day free trial</li>
                <li>✓ No setup fees</li>
                <li>✓ Cancel anytime</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right side - Registration Form */}
        <div className="w-full">
          <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm h-[600px]">
            <CardHeader className="text-center pb-4">
              <div className="flex items-center justify-between mb-2">
                <Button variant="ghost" onClick={resetSelection} className="p-2 hover:bg-gray-100 rounded-full">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    userType === "greenkeeping" ? "bg-green-100" : "bg-blue-100"
                  }`}
                >
                  {userType === "greenkeeping" ? (
                    <Leaf className={`w-5 h-5 ${userType === "greenkeeping" ? "text-green-600" : "text-blue-600"}`} />
                  ) : (
                    <TrendingUp
                      className={`w-5 h-5 ${userType === "greenkeeping" ? "text-green-600" : "text-blue-600"}`}
                    />
                  )}
                </div>
                <div className="w-8"></div>
              </div>
              <CardTitle className="text-2xl font-bold text-gray-900 mb-1">
                {userType === "greenkeeping" ? "Greenkeeping Account" : "Operations Account"}
              </CardTitle>
              <p className="text-sm text-gray-600">Complete your registration</p>
            </CardHeader>
            <CardContent className="px-6 pb-6">
              <div className="h-[450px] overflow-y-auto pr-3">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-sm font-medium text-gray-700">
                        First Name
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="firstName"
                          type="text"
                          placeholder="John"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange("firstName", e.target.value)}
                          className="pl-9 h-11 border-gray-200 focus:border-green-500 focus:ring-green-500 rounded-lg"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-sm font-medium text-gray-700">
                        Last Name
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="lastName"
                          type="text"
                          placeholder="Doe"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange("lastName", e.target.value)}
                          className="pl-9 h-11 border-gray-200 focus:border-green-500 focus:ring-green-500 rounded-lg"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                      Email Address
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@golfcourse.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className="pl-9 h-11 border-gray-200 focus:border-green-500 focus:ring-green-500 rounded-lg"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                      Phone Number
                    </Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        className="pl-9 h-11 border-gray-200 focus:border-green-500 focus:ring-green-500 rounded-lg"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="courseName" className="text-sm font-medium text-gray-700">
                      Golf Course Name
                    </Label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="courseName"
                        type="text"
                        placeholder="Pine Valley Golf Club"
                        value={formData.courseName}
                        onChange={(e) => handleInputChange("courseName", e.target.value)}
                        className="pl-9 h-11 border-gray-200 focus:border-green-500 focus:ring-green-500 rounded-lg"
                        required
                      />
                    </div>
                  </div>

                  {/* Conditional Fields Based on User Type */}
                  {userType === "greenkeeping" ? (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="position" className="text-sm font-medium text-gray-700">
                          Position/Title
                        </Label>
                        <select
                          id="position"
                          value={formData.position}
                          onChange={(e) => handleInputChange("position", e.target.value)}
                          className="w-full h-11 px-3 border border-gray-200 rounded-lg focus:border-green-500 focus:ring-green-500 bg-white"
                          required
                        >
                          <option value="">Select your position</option>
                          <option value="superintendent">Golf Course Superintendent</option>
                          <option value="assistant-superintendent">Assistant Superintendent</option>
                          <option value="groundskeeper">Groundskeeper</option>
                          <option value="equipment-manager">Equipment Manager</option>
                          <option value="irrigation-specialist">Irrigation Specialist</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="experience" className="text-sm font-medium text-gray-700">
                          Years of Experience
                        </Label>
                        <select
                          id="experience"
                          value={formData.experience}
                          onChange={(e) => handleInputChange("experience", e.target.value)}
                          className="w-full h-11 px-3 border border-gray-200 rounded-lg focus:border-green-500 focus:ring-green-500 bg-white"
                          required
                        >
                          <option value="">Select experience level</option>
                          <option value="0-2">0-2 years</option>
                          <option value="3-5">3-5 years</option>
                          <option value="6-10">6-10 years</option>
                          <option value="11-15">11-15 years</option>
                          <option value="15+">15+ years</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="courseSize" className="text-sm font-medium text-gray-700">
                          Course Size (Holes)
                        </Label>
                        <select
                          id="courseSize"
                          value={formData.courseSize}
                          onChange={(e) => handleInputChange("courseSize", e.target.value)}
                          className="w-full h-11 px-3 border border-gray-200 rounded-lg focus:border-green-500 focus:ring-green-500 bg-white"
                          required
                        >
                          <option value="">Select course size</option>
                          <option value="9">9 holes</option>
                          <option value="18">18 holes</option>
                          <option value="27">27 holes</option>
                          <option value="36">36+ holes</option>
                        </select>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="position" className="text-sm font-medium text-gray-700">
                          Position/Title
                        </Label>
                        <select
                          id="position"
                          value={formData.position}
                          onChange={(e) => handleInputChange("position", e.target.value)}
                          className="w-full h-11 px-3 border border-gray-200 rounded-lg focus:border-green-500 focus:ring-green-500 bg-white"
                          required
                        >
                          <option value="">Select your position</option>
                          <option value="general-manager">General Manager</option>
                          <option value="pro-shop-manager">Pro Shop Manager</option>
                          <option value="operations-manager">Operations Manager</option>
                          <option value="membership-director">Membership Director</option>
                          <option value="event-coordinator">Event Coordinator</option>
                          <option value="owner">Owner</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="budget" className="text-sm font-medium text-gray-700">
                          Annual Revenue Range
                        </Label>
                        <select
                          id="budget"
                          value={formData.budget}
                          onChange={(e) => handleInputChange("budget", e.target.value)}
                          className="w-full h-11 px-3 border border-gray-200 rounded-lg focus:border-green-500 focus:ring-green-500 bg-white"
                          required
                        >
                          <option value="">Select revenue range</option>
                          <option value="under-500k">Under $500K</option>
                          <option value="500k-1m">$500K - $1M</option>
                          <option value="1m-2m">$1M - $2M</option>
                          <option value="2m-5m">$2M - $5M</option>
                          <option value="5m+">$5M+</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="location" className="text-sm font-medium text-gray-700">
                          Course Location
                        </Label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                          <Input
                            id="location"
                            type="text"
                            placeholder="City, State"
                            value={formData.location}
                            onChange={(e) => handleInputChange("location", e.target.value)}
                            className="pl-9 h-11 border-gray-200 focus:border-green-500 focus:ring-green-500 rounded-lg"
                            required
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                      Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a strong password"
                        value={formData.password}
                        onChange={(e) => handleInputChange("password", e.target.value)}
                        className="pl-9 pr-10 h-11 border-gray-200 focus:border-green-500 focus:ring-green-500 rounded-lg"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">
                      Confirm Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm your password"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                        className="pl-9 pr-10 h-11 border-gray-200 focus:border-green-500 focus:ring-green-500 rounded-lg"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start space-x-2">
                    <input
                      type="checkbox"
                      className="mt-1 rounded border-gray-300 text-green-600 focus:ring-green-500"
                      required
                    />
                    <p className="text-xs text-gray-600">
                      I agree to the{" "}
                      <Link href="#" className="text-green-600 hover:text-green-700 font-medium">
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link href="#" className="text-green-600 hover:text-green-700 font-medium">
                        Privacy Policy
                      </Link>
                    </p>
                  </div>

                  <Button
                    type="submit"
                    className={`w-full h-12 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-[1.02] ${
                      userType === "greenkeeping" ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"
                    }`}
                  >
                    Create {userType === "greenkeeping" ? "Greenkeeping" : "Operations"} Account
                  </Button>

                  <div className="text-center">
                    <p className="text-gray-600 text-sm">
                      Already have an account?{" "}
                      <Link href="/login" className="text-green-600 hover:text-green-700 font-medium">
                        Sign in
                      </Link>
                    </p>
                  </div>
                </form>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
