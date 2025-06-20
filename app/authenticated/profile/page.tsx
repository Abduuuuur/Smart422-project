"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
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
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import {
  User,
  Camera,
  Lock,
  Trash2,
  LogOut,
  Edit3,
  Mail,
  Phone,
  Calendar,
  Shield,
  Upload,
  Eye,
  EyeOff,
  Check,
  X,
  Crown,
  MapPin,
} from "lucide-react"

interface UserData {
  full_name: string;
  email: string;
  role: string;
  phone: string;
  membershipType: string;
  joinDate: string;
  address: string;
  emergencyContact: string;
  profileImage: string;
}

export default function ProfilePage() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false)
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [passwordStrength, setPasswordStrength] = useState(0)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })

  useEffect(() => {
    const fetchUserProfile = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('User not logged in');
        setIsLoading(false);
        return;
      }
      try {
        const res = await fetch('http://localhost:5000/api/user/profile', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!res.ok) {
          setError('Failed to fetch profile data');
          setIsLoading(false);
          return;
        }
        const data = await res.json();
        const user: UserData = {
          full_name: data.user.full_name,
          email: data.user.email,
          role: data.user.role,
          phone: data.user.phone || '',
          membershipType: data.profile?.membership_level || '',
          joinDate: data.user.created_at ? new Date(data.user.created_at).toLocaleDateString() : '',
          address: data.user.address || '',
          emergencyContact: data.user.emergency_contact || '',
          profileImage: data.user.profile_photo || '',
        };
        setUserData(user);
      } catch (e) {
        setError('Network error');
      }
      setIsLoading(false);
    };
    fetchUserProfile();
  }, []);

  if (error) return <div>{error}</div>;
  if (!userData) return <div>Loading...</div>;

  const calculatePasswordStrength = (password: string) => {
    let strength = 0
    if (password.length >= 8) strength += 25
    if (/[A-Z]/.test(password)) strength += 25
    if (/[0-9]/.test(password)) strength += 25
    if (/[^A-Za-z0-9]/.test(password)) strength += 25
    return strength
  }

  const handlePasswordChange = (field: string, value: string) => {
    setPasswordData((prev) => ({ ...prev, [field]: value }))
    if (field === "newPassword") {
      setPasswordStrength(calculatePasswordStrength(value))
    }
  }

  const handleImageUpload = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageUpload(e.dataTransfer.files[0])
    }
  }

  const getPasswordStrengthColor = () => {
    if (passwordStrength < 25) return "bg-red-500"
    if (passwordStrength < 50) return "bg-orange-500"
    if (passwordStrength < 75) return "bg-yellow-500"
    return "bg-green-500"
  }

  const getPasswordStrengthText = () => {
    if (passwordStrength < 25) return "Weak"
    if (passwordStrength < 50) return "Fair"
    if (passwordStrength < 75) return "Good"
    return "Strong"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Personal Information */}
        <Card className="mb-8 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <User className="h-6 w-6" />
                <div>
                  <CardTitle className="text-xl">Personal Information</CardTitle>
                  <CardDescription className="text-emerald-100">
                    Manage your account details and preferences
                  </CardDescription>
                </div>
              </div>
              <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
                <DialogTrigger asChild>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                  >
                    <Edit3 className="h-4 w-4 mr-2" />
                    Edit Info
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <Edit3 className="h-5 w-5 text-emerald-600" />
                      Edit Personal Information
                    </DialogTitle>
                    <DialogDescription>Update your personal details and contact information.</DialogDescription>
                  </DialogHeader>
                  {userData && (
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="full_name">Full Name</Label>
                        <Input
                          id="full_name"
                          value={userData.full_name}
                          onChange={(e) => setUserData((prev) => prev ? { ...prev, full_name: e.target.value, email: prev.email, role: prev.role, phone: prev.phone, membershipType: prev.membershipType, joinDate: prev.joinDate, address: prev.address, emergencyContact: prev.emergencyContact, profileImage: prev.profileImage } : prev)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          value={userData.phone}
                          onChange={(e) => setUserData((prev) => prev ? { ...prev, phone: e.target.value, full_name: prev.full_name, email: prev.email, role: prev.role, membershipType: prev.membershipType, joinDate: prev.joinDate, address: prev.address, emergencyContact: prev.emergencyContact, profileImage: prev.profileImage } : prev)}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={userData.email}
                        onChange={(e) => setUserData((prev) => prev ? { ...prev, email: e.target.value, full_name: prev.full_name, role: prev.role, phone: prev.phone, membershipType: prev.membershipType, joinDate: prev.joinDate, address: prev.address, emergencyContact: prev.emergencyContact, profileImage: prev.profileImage } : prev)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Address</Label>
                      <Textarea
                        id="address"
                        value={userData.address}
                        onChange={(e) => setUserData((prev) => prev ? { ...prev, address: e.target.value, full_name: prev.full_name, email: prev.email, role: prev.role, phone: prev.phone, membershipType: prev.membershipType, joinDate: prev.joinDate, emergencyContact: prev.emergencyContact, profileImage: prev.profileImage } : prev)}
                        rows={2}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContact">Emergency Contact</Label>
                      <Input
                        id="emergencyContact"
                        value={userData.emergencyContact}
                        onChange={(e) => setUserData((prev) => prev ? { ...prev, emergencyContact: e.target.value, full_name: prev.full_name, email: prev.email, role: prev.role, phone: prev.phone, membershipType: prev.membershipType, joinDate: prev.joinDate, address: prev.address, profileImage: prev.profileImage } : prev)}
                      />
                    </div>
                  </div>
                  )}
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
                      Cancel
                    </Button>
                    <Button
                      onClick={() => {
                        setUserData(userData)
                        setIsEditModalOpen(false)
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700"
                    >
                      <Check className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                  <User className="h-5 w-5 text-emerald-600" />
                  <div>
                    <p className="text-sm text-gray-600">Full Name</p>
                    <p className="font-semibold">{userData.full_name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                  <Mail className="h-5 w-5 text-emerald-600" />
                  <div>
                    <p className="text-sm text-gray-600">Email Address</p>
                    <p className="font-semibold">{userData.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                  <Phone className="h-5 w-5 text-emerald-600" />
                  <div>
                    <p className="text-sm text-gray-600">Phone Number</p>
                    <p className="font-semibold">{userData.phone}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                  <Shield className="h-5 w-5 text-emerald-600" />
                  <div>
                    <p className="text-sm text-gray-600">Role</p>
                    <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
                      {userData.role}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                  <Crown className="h-5 w-5 text-amber-600" />
                  <div>
                    <p className="text-sm text-gray-600">Membership Type</p>
                    <Badge variant="secondary" className="bg-amber-100 text-amber-800">
                      {userData.membershipType}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                  <Calendar className="h-5 w-5 text-emerald-600" />
                  <div>
                    <p className="text-sm text-gray-600">Member Since</p>
                    <p className="font-semibold">{userData.joinDate}</p>
                  </div>
                </div>
              </div>
            </div>
            <Separator className="my-6" />
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                <MapPin className="h-5 w-5 text-emerald-600" />
                <div>
                  <p className="text-sm text-gray-600">Address</p>
                  <p className="font-semibold">{userData.address}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                <Phone className="h-5 w-5 text-red-600" />
                <div>
                  <p className="text-sm text-gray-600">Emergency Contact</p>
                  <p className="font-semibold">{userData.emergencyContact}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Photo */}
        <Card className="mb-8 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Camera className="h-6 w-6" />
                <div>
                  <CardTitle className="text-xl">Profile Photo</CardTitle>
                  <CardDescription className="text-blue-100">Update your profile picture</CardDescription>
                </div>
              </div>
              <Dialog open={isPhotoModalOpen} onOpenChange={setIsPhotoModalOpen}>
                <DialogTrigger asChild>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                  >
                    <Camera className="h-4 w-4 mr-2" />
                    Change Photo
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <Camera className="h-5 w-5 text-blue-600" />
                      Update Profile Photo
                    </DialogTitle>
                    <DialogDescription>Upload a new profile picture. Recommended size: 400x400px.</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="flex justify-center">
                      <Avatar className="h-32 w-32">
                        <AvatarImage src={selectedImage || userData.profileImage} />
                        <AvatarFallback className="text-2xl">
                          {userData.full_name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                    </div>
                    <div
                      className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                        dragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"
                      }`}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                    >
                      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-lg font-semibold text-gray-700 mb-2">
                        Drop your image here, or{" "}
                        <label className="text-blue-600 cursor-pointer hover:underline">
                          browse
                          <input
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={(e) => {
                              if (e.target.files && e.target.files[0]) {
                                handleImageUpload(e.target.files[0])
                              }
                            }}
                          />
                        </label>
                      </p>
                      <p className="text-sm text-gray-500">Supports: JPG, PNG, GIF (max 5MB)</p>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSelectedImage(null)
                        setIsPhotoModalOpen(false)
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={() => {
                        if (selectedImage) {
                          setUserData((prev) => prev ? { ...prev, profileImage: selectedImage, full_name: prev.full_name, email: prev.email, role: prev.role, phone: prev.phone, membershipType: prev.membershipType, joinDate: prev.joinDate, address: prev.address, emergencyContact: prev.emergencyContact } : prev)
                        }
                        setSelectedImage(null)
                        setIsPhotoModalOpen(false)
                      }}
                      className="bg-blue-600 hover:bg-blue-700"
                      disabled={!selectedImage}
                    >
                      <Check className="h-4 w-4 mr-2" />
                      Save Photo
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex items-center gap-6">
              <Avatar className="h-24 w-24 border-4 border-white shadow-lg">
                <AvatarImage src={userData.profileImage || "/placeholder.svg"} />
                <AvatarFallback className="text-xl bg-gradient-to-br from-emerald-500 to-blue-600 text-white">
                  {userData.full_name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{userData.full_name}</h3>
                <p className="text-gray-600">{userData.email}</p>
                <Badge variant="secondary" className="mt-2 bg-emerald-100 text-emerald-800">
                  {userData.membershipType} Member
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Password Management */}
        <Card className="mb-8 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Lock className="h-6 w-6" />
                <div>
                  <CardTitle className="text-xl">Password Management</CardTitle>
                  <CardDescription className="text-orange-100">
                    Keep your account secure with a strong password
                  </CardDescription>
                </div>
              </div>
              <Dialog open={isPasswordModalOpen} onOpenChange={setIsPasswordModalOpen}>
                <DialogTrigger asChild>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                  >
                    <Lock className="h-4 w-4 mr-2" />
                    Update Password
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <Lock className="h-5 w-5 text-orange-600" />
                      Update Password
                    </DialogTitle>
                    <DialogDescription>Enter your current password and choose a new secure password.</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="currentPassword">Current Password</Label>
                      <div className="relative">
                        <Input
                          id="currentPassword"
                          type={showCurrentPassword ? "text" : "password"}
                          value={passwordData.currentPassword}
                          onChange={(e) => handlePasswordChange("currentPassword", e.target.value)}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        >
                          {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newPassword">New Password</Label>
                      <div className="relative">
                        <Input
                          id="newPassword"
                          type={showNewPassword ? "text" : "password"}
                          value={passwordData.newPassword}
                          onChange={(e) => handlePasswordChange("newPassword", e.target.value)}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                        >
                          {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                      {passwordData.newPassword && (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Password Strength:</span>
                            <span
                              className={`font-semibold ${
                                passwordStrength < 50
                                  ? "text-red-600"
                                  : passwordStrength < 75
                                    ? "text-yellow-600"
                                    : "text-green-600"
                              }`}
                            >
                              {getPasswordStrengthText()}
                            </span>
                          </div>
                          <Progress value={passwordStrength} className="h-2" />
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm New Password</Label>
                      <div className="relative">
                        <Input
                          id="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          value={passwordData.confirmPassword}
                          onChange={(e) => handlePasswordChange("confirmPassword", e.target.value)}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                      {passwordData.confirmPassword && passwordData.newPassword !== passwordData.confirmPassword && (
                        <p className="text-sm text-red-600 flex items-center gap-1">
                          <X className="h-3 w-3" />
                          Passwords do not match
                        </p>
                      )}
                      {passwordData.confirmPassword && passwordData.newPassword === passwordData.confirmPassword && (
                        <p className="text-sm text-green-600 flex items-center gap-1">
                          <Check className="h-3 w-3" />
                          Passwords match
                        </p>
                      )}
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" })
                        setPasswordStrength(0)
                        setIsPasswordModalOpen(false)
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={() => {
                        // Handle password update logic here
                        setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" })
                        setPasswordStrength(0)
                        setIsPasswordModalOpen(false)
                      }}
                      className="bg-orange-600 hover:bg-orange-700"
                      disabled={
                        !passwordData.currentPassword ||
                        !passwordData.newPassword ||
                        passwordData.newPassword !== passwordData.confirmPassword ||
                        passwordStrength < 50
                      }
                    >
                      <Check className="h-4 w-4 mr-2" />
                      Update Password
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-full">
                  <Lock className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Password Security</p>
                  <p className="text-sm text-gray-600">Last updated: 2 weeks ago</p>
                </div>
              </div>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Strong
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Account Actions */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-t-lg">
            <div className="flex items-center gap-3">
              <Shield className="h-6 w-6" />
              <div>
                <CardTitle className="text-xl">Account Actions</CardTitle>
                <CardDescription className="text-red-100">Manage your account settings and security</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <LogOut className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Sign Out</p>
                    <p className="text-sm text-gray-600">Sign out of your account on this device</p>
                  </div>
                </div>
                <Button variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50">
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 border border-red-200 rounded-lg bg-red-50/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-100 rounded-full">
                    <Trash2 className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Delete Account</p>
                    <p className="text-sm text-gray-600">Permanently delete your account and all data</p>
                  </div>
                </div>
                <AlertDialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Account
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle className="flex items-center gap-2 text-red-600">
                        <Trash2 className="h-5 w-5" />
                        Delete Account
                      </AlertDialogTitle>
                      <AlertDialogDescription className="space-y-2">
                        <p>Are you absolutely sure you want to delete your account?</p>
                        <p className="font-semibold text-red-600">
                          This action cannot be undone. This will permanently delete your account and remove all your
                          data from our servers.
                        </p>
                        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                          <Label htmlFor="deleteConfirmPassword" className="text-sm font-medium">
                            Enter your password to confirm:
                          </Label>
                          <Input
                            id="deleteConfirmPassword"
                            type="password"
                            placeholder="Enter your password"
                            className="mt-2"
                          />
                        </div>
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction className="bg-red-600 hover:bg-red-700">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete Account
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
