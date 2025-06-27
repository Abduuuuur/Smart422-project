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
  Target,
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

const Items = [
    
  {
    title: "Farm Dashboard",
    url: "/authenticated/operation-farm-section/dashboard",
    icon: Home,
  },
  {
    title: "Marketing  & Sales & Customer",
    url: "/authenticated/operation-farm-section/marketing-sales-customer",
    icon: DollarSign,
  },
  {
    title: "Inventory",
    url: "/authenticated/operation-farm-section/inventory",
    icon: Package,
  },
  {
    title: "Machinery fleet",
    url: "/authenticated/operation-farm-section/machinery-fleet",
    icon: Building,
  },
  {
    title: "Purchase & follow & Budget",
    url: "/authenticated/operation-farm-section/achat-suivi-budget",
    icon: ShoppingCart,
  },
  {
    title: "HR Management",
    url: "/authenticated/operation-farm-section/hr-management",
    icon: Users,
  },
  {
    title: "Project management",
    url: "/authenticated/operation-farm-section/project-management",
    icon: Target,
  },
  {
    title: "Performance tracker",
    url: "/authenticated/operation-farm-section/performance-tracker",
    icon: TrendingUp,
  },
  {
    title: "Generate Reposts",
    url: "/authenticated/operation-farm-section/generate-repost",
    icon: FileText,
  },
  {
    title: "Payment & Financial",
    url: "/authenticated/operation-farm-section/payment-financial",
    icon: DollarSign,
  },
  {
    title: "Tech management",
    url: "/authenticated/operation-farm-section/tech-management",
    icon: Cpu,
  },
  {
    title: "University",
    url: "/authenticated/operation-farm-section/university",
    icon: GraduationCap,
  },
  {
    title: "Managers blogs",
    url: "/authenticated/operation-farm-section/managers-blogs",
    icon: MessageSquare,
  },
  {
    title: "Help & Support",
    url: "/authenticated/operation-farm-section/help-support",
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
            <Link href="/authenticated/operation-farm-section/dashboard" className="text-sm text-green-600 hover:text-green-700 font-medium">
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
