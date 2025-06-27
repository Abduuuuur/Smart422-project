"use client"

import type React from "react"

import {
  Calendar,
  GraduationCap,
  Headphones,
  Home,
  MessageSquare,
  Star,
  TrendingUp,
  User,
  Users,
  Brain,
  UserCheck,
  ClipboardList,
  UserCog,
  Cpu,
  DollarSign,
  BarChart3,
  Building,
  Package,
  FileText,
  HelpCircle,
  ShoppingCart,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar"
import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import SportsManagement from "@/app/authenticated/operation-golf-section/sports-management/page"

const Items = [
  {
    title: "Golf Dashboard",
    url: "/authenticated/operation-golf-section/dashboard",
    icon: BarChart3,
  },
 
  {
    title: "Reservation management",
    url: "/authenticated/operation-golf-section/reservation-management",
    icon: User,
  },
  {
    title: "Membership management",
    url: "/authenticated/operation-golf-section/member-management",
    icon: Users,
  },
  {
    title: "Guest booking & walking management",
    url: "/authenticated/operation-golf-section/guest-booking",
    icon: Building,
  },
  {
    title: "Event management",
    url: "/authenticated/operation-golf-section/event-management",
    icon: TrendingUp,
  },
  {
    title: "Proshop management",
    url: "/authenticated/operation-golf-section/proshop-management",
    icon: ShoppingCart,
  },
  {
    title: "Driving management",
    url: "/authenticated/operation-golf-section/driving-management",
    icon: UserCheck,
  },
  {
    title: "Club house management",
    url: "/authenticated/operation-golf-section/club-house",
    icon: Package,
  },
  {
    title: "Sports management",
    url: "/authenticated/operation-golf-section/sports-management",
    icon: Star,
  },
  {
    title: "Golf academic & Training module",
    url: "/authenticated/operation-golf-section/golf-academic",
    icon: GraduationCap,
  },
  {
    title: "Payment & Financial",
    url: "/authenticated/operation-golf-section/payment-financial",
    icon: DollarSign,
  },
  {
    title: "Help & Support",
    url: "/authenticated/operation-golf-section/help-support",
    icon: HelpCircle,
  },
]



export function AppSidebar() {
  return (
    <Sidebar
    className="bg-green-50"
      collapsible="icon"
      style={
        {
          "--sidebar-width-icon": "4rem",
        } as React.CSSProperties
      }
    >
      <SidebarHeader >
        <div className="flex items-center gap-3 justify-center group-data-[collapsible=icon]:justify-center">
          <div className="flex items-center justify-center">
            {/* Full logo when expanded */}
            <div className="group-data-[collapsible=icon]:hidden">
            <Link href="/authenticated/operation-golf-section/dashboard" className="text-sm text-green-600 hover:text-green-700 font-medium">
            <img src={"/logoSmart422.jpg"} className="text-white h-20" />
                  </Link>            </div>
            {/* Small logo when collapsed */}
            <div className="hidden group-data-[collapsible=icon]:block">
            </div>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-3">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {Items.map((item) => (
                <SidebarMenuItem className="mb-4" key={item.title}>
                    <SidebarMenuButton
                    asChild
                    className="hover:bg-green-100 rounded-3xl w-full"
                    tooltip={item.title}
                  >
                    <Link href={item.url} className="flex items-center gap-2 px-3 py-2 w-full">
                      <item.icon className="h-4 w-4 flex-shrink-0" />
                      <span className="text-xs">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
