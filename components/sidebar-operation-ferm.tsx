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
    title: "Dashboard",
    url: "/authenticated/operation-ferm-section/dashboard",
    icon: Home,
  },
  {
    title: "Marketing  & Sales & Customer",
    url: "/authenticated/operation-ferm-section/marketing-sales-customer",
    icon: BarChart3,
  },
  {
    title: "Inventory",
    url: "/authenticated/operation-ferm-section/inventory",
    icon: Users,
  },
  {
    title: "Machinery fleet",
    url: "/authenticated/operation-ferm-section/machinery-fleet",
    icon: Building,
  },
  {
    title: "Achat & Budget & Suivie",
    url: "/authenticated/operation-ferm-section/achat-budget-suivie",
    icon: TrendingUp,
  },
  {
    title: "HR Management",
    url: "/authenticated/operation-ferm-section/hr-management",
    icon: Users,
  },
  {
    title: "Project management",
    url: "/authenticated/operation-ferm-section/project-management",
    icon: UserCheck,
  },
  {
    title: "Performance tracker",
    url: "/authenticated/operation-ferm-section/performance-tracker",
    icon: Package,
  },
  {
    title: "Generate Reposts",
    url: "/authenticated/operation-ferm-section/generate-repost",
    icon: GraduationCap,
  },
  {
    title: "Payment & Financial",
    url: "/authenticated/operation-ferm-section/payment-financial",
    icon: GraduationCap,
  },
  {
    title: "Tech management",
    url: "/authenticated/operation-ferm-section/tech-management",
    icon: GraduationCap,
  },
  {
    title: "University",
    url: "/authenticated/operation-ferm-section/agronomy-university",
    icon: GraduationCap,
  },
  {
    title: "Managers blogs",
    url: "/authenticated/operation-ferm-section/managers-blogs",
    icon: GraduationCap,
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
              <img src="/akdital-logo2.png" alt="smart 422" className="h-10 w-auto" />
            </div>
            {/* Small logo when collapsed */}
            <div className="hidden group-data-[collapsible=icon]:block">
              <img src="/akdital-smallll.png?height=32&width=32" alt="Clinic Education" className="h-8 w-8 rounded-lg" />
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
