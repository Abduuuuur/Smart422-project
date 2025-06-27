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
  const [showPassword, setShowPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const [userData, setUserData] = useState<UserData | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('userProfile');
    if (stored) {
      setUserData(JSON.parse(stored));
    }
  }, []);

  if (!userData) return <div className="p-8 text-center">No profile data found. Please register.</div>;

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className=" md:grid-cols-2 gap-10">
          {/* Personal Info Card */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-t-lg flex items-center justify-between">
              <div className="flex items-center gap-3">
                <User className="h-6 w-6" />
                <div>
                  <CardTitle className="text-xl">Personal Information</CardTitle>
                  <CardDescription className="text-emerald-100">Manage your account details</CardDescription>
                </div>
              </div>
              <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
                <DialogTrigger asChild>
                  <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30 text-white border-white/30" onClick={() => setUserData(userData)}>
                    <Edit3 className="h-4 w-4 mr-2" />Edit Info
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Edit Personal Information</DialogTitle>
                    <DialogDescription>Update your details below.</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <Label>Full Name</Label>
                    <Input value={userData?.full_name || ''} onChange={(e) => setUserData((prev) => prev ? { ...prev, full_name: e.target.value } : prev)} />
                    <Label>Email</Label>
                    <Input value={userData?.email || ''} onChange={(e) => setUserData((prev) => prev ? { ...prev, email: e.target.value } : prev)} />
                    <Label>Role</Label>
                    <Input value={'Not set'} disabled />
                    <Label>Phone</Label>
                    <Input value={'Not set'} disabled />
                    <Label>Address</Label>
                    <Textarea value={userData?.address || ''} onChange={(e) => setUserData((prev) => prev ? { ...prev, address: e.target.value } : prev)} />
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>Cancel</Button>
                    <Button onClick={() => {
                      setUserData(userData)
                      setIsEditModalOpen(false)
                    }} className="bg-emerald-600 hover:bg-emerald-700">Save</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent className="p-8 space-y-4">
              <div className="flex items-center gap-6">
                <Avatar className="h-24 w-24">
                  {userData.profileImage ? <AvatarImage src={userData.profileImage} alt={userData.full_name} /> : <AvatarFallback>{userData.full_name?.[0]}</AvatarFallback>}
                </Avatar>
                <div className="space-y-2">
                  <div><Label>Name:</Label> <span>{userData.full_name || 'Not set'}</span></div>
                  <div><Label>Email:</Label> <span>{userData.email || 'Not set'}</span></div>
                  <div><Label>Role:</Label> <span>{userData.role || 'Not set'}</span></div>
                  <div><Label>Phone:</Label> <span>{userData.phone || 'Not set'}</span></div>
                  <div><Label>Address:</Label> <span>{userData.address || 'Not set'}</span></div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Password Management Card */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-t-lg flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Lock className="h-6 w-6" />
                <div>
                  <CardTitle className="text-xl">Password Management</CardTitle>
                  <CardDescription className="text-orange-100">Change your password (UI only)</CardDescription>
                </div>
              </div>
              <Dialog open={isPasswordModalOpen} onOpenChange={setIsPasswordModalOpen}>
                <DialogTrigger asChild>
                  <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30 text-white border-white/30">Change Password</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Change Password</DialogTitle>
                    <DialogDescription>This is a demo UI. No real password change will occur.</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <Label>Current Password</Label>
                    <Input type={showPassword ? 'text' : 'password'} value={''} readOnly />
                    <Button type="button" variant="ghost" size="sm" onClick={() => setShowPassword(s => !s)}>{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</Button>
                    <Label>New Password</Label>
                    <Input type={showNewPassword ? 'text' : 'password'} value={''} readOnly />
                    <Button type="button" variant="ghost" size="sm" onClick={() => setShowNewPassword(s => !s)}>{showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</Button>
                    <Label>Confirm New Password</Label>
                    <Input type={showConfirmPassword ? 'text' : 'password'} value={''} readOnly />
                    <Button type="button" variant="ghost" size="sm" onClick={() => setShowConfirmPassword(s => !s)}>{showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</Button>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsPasswordModalOpen(false)}>Cancel</Button>
                    <Button onClick={() => setIsPasswordModalOpen(false)} className="bg-orange-600 hover:bg-orange-700">Save (UI only)</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent className="p-8">
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="bg-green-100 text-green-800">Strong</Badge>
                <span className="text-gray-600">(Password management is demo only)</span>
              </div>
            </CardContent>
          </Card>

          {/* Account Actions Card */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-t-lg flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield className="h-6 w-6" />
                <div>
                  <CardTitle className="text-xl">Account Actions</CardTitle>
                  <CardDescription className="text-red-100">Manage your account</CardDescription>
                </div>
              </div>
              <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
                <DialogTrigger asChild>
                  <Button variant="destructive" size="sm">Delete Account</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Delete Account</DialogTitle>
                    <DialogDescription>This will clear your profile from this browser. This is a demo action.</DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)}>Cancel</Button>
                    <Button onClick={() => {
                      setIsDeleteModalOpen(false)
                      // Handle delete logic here
                    }} className="bg-red-600 hover:bg-red-700">Delete</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent className="p-8">
              <div className="flex items-center gap-3">
                <LogOut className="h-5 w-5 text-blue-600" />
                <span className="text-gray-700">Sign out (clear profile)</span>
                <Button variant="outline" size="sm" onClick={() => {
                  localStorage.removeItem('token')
                  setUserData(null)
                }}>Sign Out</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
