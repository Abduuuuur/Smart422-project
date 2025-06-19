"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import {
  User,
  Lock,
  Mail,
  Camera,
  Leaf,
  GuitarIcon as Golf,
  Settings,
  Wrench,
  ArrowLeft,
  ArrowRight,
  Upload,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Sparkles,
} from "lucide-react"

type Role = "agronomy" | "golf" | "operations" | "greenkeeper"

interface form {
  role: Role | null
  full_name: string
  email: string
  password: string
  confirmPassword: string
  profilePhoto: File | null
  // Role-specific fields
  specialization?: string
  yearsExperience?: number
  sensorAccess?: boolean
  notes?: string
  handicap?: number
  membershipLevel?: string
  preferredClub?: string
  coachName?: string
  shiftSchedule?: string
  assignedZone?: string
  toolsAccess?: string[]
  machineCertification?: string
  assignedArea?: string
  irrigationResponsibility?: boolean
}

const roles = [
  {
    id: "agronomy" as Role,
    title: "Agronomy",
    description: "Soil and plant health specialists managing course ecosystem",
    icon: Leaf,
    color: "from-emerald-400 via-green-500 to-teal-600",
    bgPattern: "bg-gradient-to-br from-emerald-50 to-green-100",
    image: "/placeholder.svg?height=300&width=400",
    features: ["Soil Analysis", "Plant Health", "Environmental Monitoring", "Sustainability"],
  },
  {
    id: "golf" as Role,
    title: "Golf Professional",
    description: "Golf experts and players enhancing the game experience",
    icon: Golf,
    color: "from-blue-400 via-indigo-500 to-purple-600",
    bgPattern: "bg-gradient-to-br from-blue-50 to-indigo-100",
    image: "/placeholder.svg?height=300&width=400",
    features: ["Course Management", "Player Development", "Equipment", "Strategy"],
  },
  {
    id: "operations" as Role,
    title: "Operations",
    description: "Course operations and maintenance coordination",
    icon: Settings,
    color: "from-orange-400 via-red-500 to-pink-600",
    bgPattern: "bg-gradient-to-br from-orange-50 to-red-100",
    image: "/placeholder.svg?height=300&width=400",
    features: ["Facility Management", "Staff Coordination", "Equipment", "Scheduling"],
  },
  {
    id: "greenkeeper" as Role,
    title: "Greenkeeper",
    description: "Turf and grounds maintenance specialists",
    icon: Wrench,
    color: "from-purple-400 via-violet-500 to-indigo-600",
    bgPattern: "bg-gradient-to-br from-purple-50 to-violet-100",
    image: "/placeholder.svg?height=300&width=400",
    features: ["Turf Management", "Irrigation", "Equipment Operation", "Course Aesthetics"],
  },
]

const toolsOptions = [
  "Mowers",
  "Irrigation Systems",
  "Fertilizer Equipment",
  "Pest Control Tools",
  "Soil Testing Equipment",
  "Maintenance Tools",
  "Safety Equipment",
]

export default function MultiStepRegister() {
  const [step, setStep] = useState(1)
  
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [form, setForm] = useState<form>({
    full_name: '',
    email: '',
    password: '',
    role: null, 
    confirmPassword: "",
    profilePhoto: null,
    toolsAccess: [],
    specialization: "",
    yearsExperience: 0,
    sensorAccess: false,
    notes: "",
    handicap: 0,
    membershipLevel: "",
    preferredClub: "",
    coachName: "",
    shiftSchedule: "",
    assignedZone: "",
    machineCertification: "",
    assignedArea: "",
    irrigationResponsibility: false,
  });
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const getPasswordStrength = (password: string) => {
    let strength = 0
    if (password.length >= 8) strength += 25
    if (/[A-Z]/.test(password)) strength += 25
    if (/[a-z]/.test(password)) strength += 25
    if (/[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password)) strength += 25
    return strength
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!form.full_name.trim()) newErrors.full_name = "Full name is required"
    if (!form.email.trim()) newErrors.email = "Email is required"
    else if (!validateEmail(form.email)) newErrors.email = "Invalid email format"
    if (!form.password) newErrors.password = "Password is required"
    else if (form.password.length < 8) newErrors.password = "Password must be at least 8 characters"
    if (form.password !== form.confirmPassword) newErrors.confirmPassword = "Passwords do not match"

    // Role-specific validation
    if (form.role === "agronomy") {
      if (!form.specialization?.trim()) newErrors.specialization = "Specialization is required"
      if (!form.yearsExperience || form.yearsExperience < 0)
        newErrors.yearsExperience = "Valid experience is required"
    }
    if (form.role === "golf") {
      if (!form.handicap || form.handicap < 0 || form.handicap > 54)
        newErrors.handicap = "Valid handicap (0-54) is required"
      if (!form.membershipLevel) newErrors.membershipLevel = "Membership level is required"
    }
    if (form.role === "operations") {
      if (!form.shiftSchedule) newErrors.shiftSchedule = "Shift schedule is required"
      if (!form.assignedZone?.trim()) newErrors.assignedZone = "Assigned zone is required"
    }
    if (form.role === "greenkeeper") {
      if (!form.machineCertification?.trim()) newErrors.machineCertification = "Machine certification is required"
      if (!form.assignedArea?.trim()) newErrors.assignedArea = "Assigned area is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleRoleSelect = (role: Role) => {
    setForm({ ...form, role })
    setStep(2)
  }

  const handleInputChange = (field: keyof typeof form, value: any) => {
    setForm({ ...form, [field]: value })
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" })
    }
  }

  const handleToolsChange = (tool: string, checked: boolean) => {
    const currentTools = form.toolsAccess || []
    const updatedTools = checked ? [...currentTools, tool] : currentTools.filter((t) => t !== tool)
    handleInputChange("toolsAccess", updatedTools)
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors({ ...errors, profilePhoto: "File size must be less than 5MB" })
        return
      }
      if (!file.type.startsWith("image/")) {
        setErrors({ ...errors, profilePhoto: "Please select an image file" })
        return
      }
      handleInputChange("profilePhoto", file)
      setErrors({ ...errors, profilePhoto: "" })
    }
  }

  const handleSubmit = async () => {
    if (!validateForm()) return;
  
    setIsSubmitting(true);
    setErrors({ submit: '' }); // clear previous errors
  
    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),  // make sure formData keys match backend!
      });
  
      const data = await res.json();
  
      if (!res.ok) {
        setErrors({ submit: data.message || 'Registration failed. Please try again.' });
      } else {
        setIsSuccess(true);
        setTimeout(() => {
          window.location.href = '/login'; // redirect after success
        }, 3000);
      }
    } catch (error) {
      setErrors({ submit: 'Network or server error. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  
  
  

  const selectedRole = roles.find((r) => r.id === form.role)
  const passwordStrength = getPasswordStrength(form.password)

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center backdrop-blur-sm bg-white/80 border-0 shadow-2xl">
          <CardContent className="pt-8 pb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-emerald-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent mb-3">
              Welcome Aboard!
            </h2>
            <p className="text-gray-600 mb-6 text-lg">
              Your account has been created successfully. Redirecting to login...
            </p>
            <div className="flex justify-center">
              <div className="animate-spin w-8 h-8 border-3 border-emerald-200 border-t-emerald-600 rounded-full"></div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-emerald-400/20 to-green-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-blue-400/20 to-purple-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 py-8 px-4">
        {/* Header */}
        <div className="text-center mb-5">
          
          <h1 className="text-4xl md:text-4xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-emerald-800 bg-clip-text text-transparent mb-4">
            {step === 1 ? "Choose Your Path" : "Complete Your Journey"}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {step === 1
              ? "Select your role to unlock personalized features and join our professional community"
              : `Finalize your ${selectedRole?.title} profile and start your Smart 422 experience`}
          </p>
        </div>

        {/* Progress Bar */}
        {step === 2 && (
          <div className="max-w-2xl mx-auto mb-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-gray-700">Registration Progress</span>
              <span className="text-sm text-emerald-600 font-medium">Step 2 of 2</span>
            </div>
            <div className="relative">
              <Progress value={100} className="h-3 bg-gray-200" />
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-green-600 rounded-full"></div>
            </div>
          </div>
        )}

        {/* Step 1: Modern Role Selection */}
        {step === 1 && (
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {roles.map((role, index) => {
                const IconComponent = role.icon
                return (
                  <Card
                    key={role.id}
                    className={`group cursor-pointer transition-all duration-500 hover:scale-[1.02] border-0 shadow-xl hover:shadow-2xl backdrop-blur-sm bg-white/90 overflow-hidden ${
                      index % 2 === 0 ? "lg:translate-y-4" : "lg:-translate-y-4"
                    }`}
                    onClick={() => handleRoleSelect(role.id)}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <div className={`absolute inset-0 bg-gradient-to-r ${role.color} opacity-90`}></div>
                      <img
                        src={role.image || "/placeholder.svg"}
                        alt={role.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                      <div className="absolute top-4 right-4">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4">
                        <h3 className="text-2xl font-bold text-white mb-1">{role.title}</h3>
                        <p className="text-white/90 text-sm">{role.description}</p>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                          {role.features.map((feature) => (
                            <span
                              key={feature}
                              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                        <Button
                          className={`w-full bg-gradient-to-r ${role.color} hover:opacity-90 text-white border-0 shadow-lg group-hover:shadow-xl transition-all duration-300`}
                        >
                          Join as {role.title}
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        )}

        {/* Step 2: Modern Registration Form with Image Layout */}
        {step === 2 && selectedRole && (
          <div className="max-w-6xl mx-auto">
            <Card className="overflow-hidden border-0 shadow-2xl backdrop-blur-sm bg-white/95">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Left Side - Image and Role Info */}
                <div className="relative">
                  <div className="h-full min-h-[600px] relative overflow-hidden">
                    <img
                      src={selectedRole.image || "/placeholder.svg"}
                      alt={selectedRole.title}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-r ${selectedRole.color} opacity-90`}></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

                    {/* Role Info Overlay */}
                    <div className="absolute inset-0 flex flex-col justify-between p-8 text-white">
                      <div>
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6">
                          <selectedRole.icon className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-3xl font-bold mb-3">{selectedRole.title}</h2>
                        <p className="text-white/90 text-lg mb-6">{selectedRole.description}</p>
                        <div className="space-y-2">
                          {selectedRole.features.map((feature) => (
                            <div key={feature} className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-white rounded-full"></div>
                              <span className="text-white/90">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                        <p className="text-sm text-white/80">
                          Join our community of professionals and unlock advanced features tailored for your role.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side - Registration Form */}
                <div className="p-8 lg:p-12">
                  <div className="max-w-md mx-auto">
                    <div className="mb-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Create Your Account</h3>
                      <p className="text-gray-600">Complete your profile to get started</p>
                    </div>

                    <div className="space-y-6">
                      {/* Common Fields */}
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="fullName" className="text-sm font-semibold text-gray-700">
                            Full Name *
                          </Label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                              id="fullName"
                              placeholder="Enter your full name"
                              className="pl-10 h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                              value={form.full_name}
                              onChange={(e) => handleInputChange("full_name", e.target.value)}
                            />
                          </div>
                          {errors.fullName && <p className="text-sm text-red-600">{errors.fullName}</p>}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-sm font-semibold text-gray-700">
                            Email Address *
                          </Label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                              id="email"
                              type="email"
                              placeholder="Enter your email"
                              className="pl-10 h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                              value={form.email}
                              onChange={(e) => handleInputChange("email", e.target.value)}
                            />
                          </div>
                          {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="password" className="text-sm font-semibold text-gray-700">
                              Password *
                            </Label>
                            <div className="relative">
                              <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                              <Input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Create password"
                                className="pl-10 pr-10 h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                                value={form.password}
                                onChange={(e) => handleInputChange("password", e.target.value)}
                              />
                              <button
                                type="button"
                                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                                onClick={() => setShowPassword(!showPassword)}
                              >
                                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                              </button>
                            </div>
                            {form.password && (
                              <div className="space-y-1">
                                <div className="flex justify-between text-xs">
                                  <span className="text-gray-500">Strength</span>
                                  <span
                                    className={
                                      passwordStrength < 50
                                        ? "text-red-600"
                                        : passwordStrength < 75
                                          ? "text-yellow-600"
                                          : "text-green-600"
                                    }
                                  >
                                    {passwordStrength < 50 ? "Weak" : passwordStrength < 75 ? "Medium" : "Strong"}
                                  </span>
                                </div>
                                <Progress value={passwordStrength} className="h-1" />
                              </div>
                            )}
                            {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="confirmPassword" className="text-sm font-semibold text-gray-700">
                              Confirm *
                            </Label>
                            <div className="relative">
                              <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                              <Input
                                id="confirmPassword"
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder="Confirm password"
                                className="pl-10 pr-10 h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                                value={form.confirmPassword}
                                onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                              />
                              <button
                                type="button"
                                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              >
                                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                              </button>
                            </div>
                            {errors.confirmPassword && <p className="text-sm text-red-600">{errors.confirmPassword}</p>}
                          </div>
                        </div>

                        {/* Profile Photo Upload */}
                        <div className="space-y-2">
                          <Label className="text-sm font-semibold text-gray-700">Profile Photo (Optional)</Label>
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                              {form.profilePhoto ? (
                                <img
                                  src={URL.createObjectURL(form.profilePhoto) || "/placeholder.svg"}
                                  alt="Profile preview"
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <Camera className="w-6 h-6 text-gray-400" />
                              )}
                            </div>
                            <div className="flex-1">
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileUpload}
                                className="hidden"
                                id="profilePhoto"
                              />
                              <Label htmlFor="profilePhoto" className="cursor-pointer">
                                <div className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                                  <Upload className="w-4 h-4" />
                                  <span className="text-sm">Choose Photo</span>
                                </div>
                              </Label>
                              {errors.profilePhoto && (
                                <p className="text-sm text-red-600 mt-1">{errors.profilePhoto}</p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Role-specific Fields */}
                      {form.role === "agronomy" && (
                        <div className="space-y-4 border-t pt-6">
                          <h4 className="text-lg font-semibold text-gray-900">Agronomy Specialization</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="specialization" className="text-sm font-semibold text-gray-700">
                                Specialization *
                              </Label>
                              <Input
                                id="specialization"
                                placeholder="e.g., Soil Science"
                                className="h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                                value={form.specialization || ""}
                                onChange={(e) => handleInputChange("specialization", e.target.value)}
                              />
                              {errors.specialization && <p className="text-sm text-red-600">{errors.specialization}</p>}
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="yearsExperience" className="text-sm font-semibold text-gray-700">
                                Experience (Years) *
                              </Label>
                              <Input
                                id="yearsExperience"
                                type="number"
                                min="0"
                                placeholder="0"
                                className="h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                                value={form.yearsExperience || ""}
                                onChange={(e) =>
                                  handleInputChange("yearsExperience", Number.parseInt(e.target.value) || 0)
                                }
                              />
                              {errors.yearsExperience && (
                                <p className="text-sm text-red-600">{errors.yearsExperience}</p>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="sensorAccess"
                              checked={form.sensorAccess || false}
                              onCheckedChange={(checked) => handleInputChange("sensorAccess", checked)}
                            />
                            <Label htmlFor="sensorAccess" className="text-sm">
                              Request sensor access
                            </Label>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="notes" className="text-sm font-semibold text-gray-700">
                              Additional Notes
                            </Label>
                            <Textarea
                              id="notes"
                              placeholder="Any additional information"
                              className="border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                              value={form.notes || ""}
                              onChange={(e) => handleInputChange("notes", e.target.value)}
                            />
                          </div>
                        </div>
                      )}

                      {form.role === "golf" && (
                        <div className="space-y-4 border-t pt-6">
                          <h4 className="text-lg font-semibold text-gray-900">Golf Profile</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="handicap" className="text-sm font-semibold text-gray-700">
                                Handicap *
                              </Label>
                              <Input
                                id="handicap"
                                type="number"
                                min="0"
                                max="54"
                                placeholder="0"
                                className="h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                                value={form.handicap || ""}
                                onChange={(e) => handleInputChange("handicap", Number.parseInt(e.target.value) || 0)}
                              />
                              {errors.handicap && <p className="text-sm text-red-600">{errors.handicap}</p>}
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="membershipLevel" className="text-sm font-semibold text-gray-700">
                                Membership *
                              </Label>
                              <Select
                                value={form.membershipLevel || ""}
                                onValueChange={(value) => handleInputChange("membershipLevel", value)}
                              >
                                <SelectTrigger className="h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500">
                                  <SelectValue placeholder="Select level" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="bronze">Bronze</SelectItem>
                                  <SelectItem value="silver">Silver</SelectItem>
                                  <SelectItem value="gold">Gold</SelectItem>
                                  <SelectItem value="platinum">Platinum</SelectItem>
                                </SelectContent>
                              </Select>
                              {errors.membershipLevel && (
                                <p className="text-sm text-red-600">{errors.membershipLevel}</p>
                              )}
                            </div>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="preferredClub" className="text-sm font-semibold text-gray-700">
                                Preferred Club
                              </Label>
                              <Input
                                id="preferredClub"
                                placeholder="e.g., Driver"
                                className="h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                                value={form.preferredClub || ""}
                                onChange={(e) => handleInputChange("preferredClub", e.target.value)}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="coachName" className="text-sm font-semibold text-gray-700">
                                Coach Name
                              </Label>
                              <Input
                                id="coachName"
                                placeholder="Your coach"
                                className="h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                                value={form.coachName || ""}
                                onChange={(e) => handleInputChange("coachName", e.target.value)}
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {form.role === "operations" && (
                        <div className="space-y-4 border-t pt-6">
                          <h4 className="text-lg font-semibold text-gray-900">Operations Details</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="shiftSchedule" className="text-sm font-semibold text-gray-700">
                                Shift Schedule *
                              </Label>
                              <Select
                                value={form.shiftSchedule || ""}
                                onValueChange={(value) => handleInputChange("shiftSchedule", value)}
                              >
                                <SelectTrigger className="h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500">
                                  <SelectValue placeholder="Select shift" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="morning">Morning (6 AM - 2 PM)</SelectItem>
                                  <SelectItem value="evening">Evening (2 PM - 10 PM)</SelectItem>
                                  <SelectItem value="night">Night (10 PM - 6 AM)</SelectItem>
                                  <SelectItem value="rotating">Rotating Shifts</SelectItem>
                                </SelectContent>
                              </Select>
                              {errors.shiftSchedule && <p className="text-sm text-red-600">{errors.shiftSchedule}</p>}
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="assignedZone" className="text-sm font-semibold text-gray-700">
                                Assigned Zone *
                              </Label>
                              <Input
                                id="assignedZone"
                                placeholder="e.g., Front 9"
                                className="h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                                value={form.assignedZone || ""}
                                onChange={(e) => handleInputChange("assignedZone", e.target.value)}
                              />
                              {errors.assignedZone && <p className="text-sm text-red-600">{errors.assignedZone}</p>}
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm font-semibold text-gray-700">Tools Access</Label>
                            <div className="grid grid-cols-2 gap-2">
                              {toolsOptions.map((tool) => (
                                <div key={tool} className="flex items-center space-x-2">
                                  <Checkbox
                                    id={tool}
                                    checked={(form.toolsAccess || []).includes(tool)}
                                    onCheckedChange={(checked) => handleToolsChange(tool, checked as boolean)}
                                  />
                                  <Label htmlFor={tool} className="text-sm">
                                    {tool}
                                  </Label>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {form.role === "greenkeeper" && (
                        <div className="space-y-4 border-t pt-6">
                          <h4 className="text-lg font-semibold text-gray-900">Greenkeeper Profile</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="machineCertification" className="text-sm font-semibold text-gray-700">
                                Certification *
                              </Label>
                              <Input
                                id="machineCertification"
                                placeholder="e.g., Turf Equipment Operator"
                                className="h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                                value={form.machineCertification || ""}
                                onChange={(e) => handleInputChange("machineCertification", e.target.value)}
                              />
                              {errors.machineCertification && (
                                <p className="text-sm text-red-600">{errors.machineCertification}</p>
                              )}
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="assignedArea" className="text-sm font-semibold text-gray-700">
                                Assigned Area *
                              </Label>
                              <Input
                                id="assignedArea"
                                placeholder="e.g., Greens"
                                className="h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                                value={form.assignedArea || ""}
                                onChange={(e) => handleInputChange("assignedArea", e.target.value)}
                              />
                              {errors.assignedArea && <p className="text-sm text-red-600">{errors.assignedArea}</p>}
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="irrigationResponsibility"
                              checked={form.irrigationResponsibility || false}
                              onCheckedChange={(checked) => handleInputChange("irrigationResponsibility", checked)}
                            />
                            <Label htmlFor="irrigationResponsibility" className="text-sm">
                              Irrigation system responsibility
                            </Label>
                          </div>
                        </div>
                      )}

                      {/* Submit Section */}
                      <div className="border-t pt-6">
                        {errors.submit && (
                          <div className="flex items-center gap-2 text-red-600 mb-4 p-3 bg-red-50 rounded-lg">
                            <AlertCircle className="w-4 h-4" />
                            <span className="text-sm">{errors.submit}</span>
                          </div>
                        )}
                        <div className="flex gap-4">
                          <Button
                            variant="outline"
                            onClick={() => setStep(1)}
                            className="flex-1 h-12 border-gray-200 hover:bg-gray-50"
                          >
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back
                          </Button>
                          <Button
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                            className={`flex-1 h-12 bg-gradient-to-r ${selectedRole.color} hover:opacity-90 text-white border-0 shadow-lg`}
                          >
                            {isSubmitting ? (
                              <>
                                <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                                Creating Account...
                              </>
                            ) : (
                              <>
                                Complete Registration
                                <ArrowRight className="w-4 h-4 ml-2" />
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
