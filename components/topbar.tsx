"use client"

import type React from "react"

import { useEffect, useState } from "react"
import {
  Bell,
  User,
  Settings,
  LogOut,
  Menu,
  Search,
  X,
  MessageSquare,
  Calendar,
  Trophy,
  AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface TopBarProps {
  title: string
  onMenuClick?: () => void
  showMenuButton?: boolean
}

interface Notification {
  id: string
  type: "message" | "booking" | "achievement" | "alert"
  title: string
  description: string
  time: string
  read: boolean
}

export default function TopNavbar({ title, onMenuClick, showMenuButton = false }: TopBarProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [showSearch, setShowSearch] = useState(false)
  const [userName, setUserName] = useState("Guest"); 
  const router = useRouter();

  useEffect(() => {
    try {
      const userData = localStorage.getItem("user");
      if (userData) {
        const user = JSON.parse(userData);
        setUserName(user.full_name || "User");
      }
    } catch (err) {
      console.error("Error loading user info:", err);
    }
  }, []);

  const notifications: Notification[] = [
    {
      id: "1",
      type: "booking",
      title: "Tee Time Confirmed",
      description: "Your 2:30 PM tee time for tomorrow has been confirmed",
      time: "5 min ago",
      read: false,
    },
    {
      id: "2",
      type: "message",
      title: "New Message from Coach",
      description: "Your swing analysis is ready for review",
      time: "1 hour ago",
      read: false,
    },
    {
      id: "3",
      type: "achievement",
      title: "Achievement Unlocked!",
      description: 'You completed the "Putting Master" training module',
      time: "2 hours ago",
      read: true,
    },
    {
      id: "4",
      type: "alert",
      title: "Weather Alert",
      description: "Rain expected tomorrow morning - consider rescheduling",
      time: "3 hours ago",
      read: true,
    },
    {
      id: "5",
      type: "booking",
      title: "Spa Appointment Reminder",
      description: "Your massage appointment is scheduled for 4:00 PM today",
      time: "4 hours ago",
      read: true,
    },
  ]

  const unreadCount = notifications.filter((n) => !n.read).length

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "message":
        return <MessageSquare className="h-4 w-4 text-blue-500" />
      case "booking":
        return <Calendar className="h-4 w-4 text-emerald-500" />
      case "achievement":
        return <Trophy className="h-4 w-4 text-yellow-500" />
      case "alert":
        return <AlertCircle className="h-4 w-4 text-orange-500" />
      default:
        return <Bell className="h-4 w-4 text-gray-500" />
    }
  }

  const handleProfileClick = () => {
    console.log("Navigate to profile")
  }

  const handleSettingsClick = () => {
    console.log("Navigate to settings")
  }

  const handleLogoutClick = () => {
    router.push("/");
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Search for:", searchQuery)
  }

  return (
    <div className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60 shadow-sm">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        {/* Left side - Menu button (mobile) and Title */}
        <div className="flex items-center gap-4 flex-1">
          {showMenuButton && (
            <Button variant="ghost" size="icon" className="md:hidden hover:bg-emerald-50" onClick={onMenuClick}>
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          )}

          <div className="flex items-center gap-3">
            
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-gray-900 bg-gradient-to-r from-emerald-600 to-emerald-800 bg-clip-text text-transparent">
                {title}
              </h1>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search courses, bookings, members..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 h-10 bg-gray-50/50 border-gray-200 focus:bg-white focus:border-emerald-300 focus:ring-emerald-200 rounded-xl transition-all duration-200"
              />
            </form>
          </div>
        </div>

        {/* Right side - Search (mobile), Notifications and Profile */}
        <div className="flex items-center gap-2">
          {/* Mobile Search Toggle */}
          <div className="md:hidden">
            {showSearch ? (
              <div className="flex items-center gap-2">
                <form onSubmit={handleSearch} className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 h-9 w-48 bg-gray-50/50 border-gray-200 focus:bg-white focus:border-emerald-300 rounded-lg text-sm"
                    autoFocus
                  />
                </form>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 hover:bg-gray-100"
                  onClick={() => setShowSearch(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 hover:bg-emerald-50 rounded-xl"
                onClick={() => setShowSearch(true)}
              >
                <Search className="h-5 w-5 text-gray-600" />
                <span className="sr-only">Search</span>
              </Button>
            )}
          </div>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="relative h-10 w-10 hover:bg-emerald-50 rounded-xl transition-all duration-200"
              >
                <Bell className="h-5 w-5 text-gray-600" />
                {unreadCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-red-500 hover:bg-red-600 animate-pulse"
                  >
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </Badge>
                )}
                <span className="sr-only">Notifications {unreadCount > 0 && `(${unreadCount})`}</span>
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-80 p-0" align="end" forceMount>
              <div className="p-4 border-b bg-gradient-to-r from-emerald-50 to-emerald-100">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">Notifications</h3>
                  {unreadCount > 0 && (
                    <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                      {unreadCount} new
                    </Badge>
                  )}
                </div>
              </div>

              <ScrollArea className="h-80">
                <div className="p-2">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors ${
                        !notification.read ? "bg-blue-50/50 border-l-2 border-l-blue-400" : ""
                      }`}
                    >
                      <div className="flex-shrink-0 mt-1">{getNotificationIcon(notification.type)}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p
                            className={`text-sm font-medium text-gray-900 ${!notification.read ? "font-semibold" : ""}`}
                          >
                            {notification.title}
                          </p>
                          {!notification.read && <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>}
                        </div>
                        <p className="text-xs text-gray-600 mt-1 line-clamp-2">{notification.description}</p>
                        <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              <div className="p-3 border-t bg-gray-50">
                <Button
                  variant="ghost"
                  className="w-full text-sm text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                >
                  View all notifications
                </Button>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="relative h-12 w-12 rounded-xl hover:bg-emerald-50 transition-all duration-200 p-0"
              >
                <Avatar className="h-10 w-10 ring-2 ring-emerald-100 hover:ring-emerald-200 transition-all duration-200">
                  <AvatarImage src="/placeholder.svg?height=40&width=40" alt="Profile picture" />
                  <AvatarFallback className="bg-gradient-to-br from-emerald-100 to-emerald-200 text-emerald-700 font-semibold text-sm">
                    JD
                  </AvatarFallback>
                </Avatar>
                <span className="sr-only">Open user menu</span>
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-64 p-0" align="end" forceMount>
              <div className="p-4 bg-gradient-to-r from-emerald-50 to-emerald-100">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12 ring-2 ring-white">
                    <AvatarImage src="/placeholder.svg?height=48&width=48" alt="Profile picture" />
                    <AvatarFallback className="bg-gradient-to-br from-emerald-100 to-emerald-200 text-emerald-700 font-semibold">
                      JD
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <p className="text-sm font-semibold text-gray-900">{userName}</p>
                   
                  </div>
                </div>
              </div>

              <div className="p-2">
                <DropdownMenuItem
                  onClick={handleProfileClick}
                  className="cursor-pointer hover:bg-emerald-50 rounded-lg p-3"
                >
                  <User className="mr-3 h-4 w-4 text-emerald-600" />
                  <Link href="/authenticated/profile"><div>
                    <p className="text-sm font-medium">My Profile</p>
                    <p className="text-xs text-gray-500">View and edit your profile</p>
                  </div></Link>

                  
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={handleSettingsClick}
                  className="cursor-pointer hover:bg-emerald-50 rounded-lg p-3"
                >
                  <Settings className="mr-3 h-4 w-4 text-emerald-600" />
                  <div>
                    <p className="text-sm font-medium">Settings</p>
                    <p className="text-xs text-gray-500">Preferences and account settings</p>
                  </div>
                </DropdownMenuItem>
              </div>

              <DropdownMenuSeparator />

              <div className="p-2">
                <DropdownMenuItem
                  onClick={handleLogoutClick}
                  className="cursor-pointer text-red-600 hover:bg-red-50 hover:text-red-700 rounded-lg p-3"
                >
                  <LogOut className="mr-3 h-4 w-4" />
                  <div>
                    <p className="text-sm font-medium">Log Out</p>
                    <p className="text-xs text-red-400">Sign out of your account</p>
                  </div>
                </DropdownMenuItem>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  )
}
