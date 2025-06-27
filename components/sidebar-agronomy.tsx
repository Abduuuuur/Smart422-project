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
  Book,
  Award,
  Target,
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

const Items = [
    
  {
    title: "Agronomy Dashboard",
    url: "/authenticated/agronomy-section/dashboard",
    icon: Home,
  },
  {
    title: "My field",
    url: "/authenticated/agronomy-section/my-course",
    icon: Book,
  },
  {
    title: "Programme builder",
    url: "/authenticated/agronomy-section/programme-builder",
    icon: Brain,
  },
  {
    title: "Machinery Fleet",
    url: "/authenticated/agronomy-section/machinery-fleet",
    icon: Building,
  },
  {
    title: "Inventory",
    url: "/authenticated/agronomy-section/inventory",
    icon: Package,
  },
  {
    title: "HR management",
    url: "/authenticated/agronomy-section/hr-management",
    icon: Users,
  },
  {
    title: "Purchase & follow & Budget",
    url: "/authenticated/agronomy-section/achat-suivi-budget",
    icon: ShoppingCart,
  },
  {
    title: "Project management",
    url: "/authenticated/agronomy-section/project-management",
    icon: Target,
  },
  {
    title: "Performance tracker",
    url: "/authenticated/agronomy-section/performance-tracker",
    icon: TrendingUp,
  },
  {
    title: "Quality certifications",
    url: "/authenticated/agronomy-section/quality-certification",
    icon: Award,
  },
  {
    title: "Generate Reposts",
    url: "/authenticated/agronomy-section/generate-repost",
    icon: FileText,
  },
  {
    title: "Agronomy University",
    url: "/authenticated/agronomy-section/agronomy-university",
    icon: GraduationCap,
  },
  {
    title: "Agronomy Blog",
    url: "/authenticated/agronomy-section/agronomy-blog",
    icon: User  ,
  },
  {
    title: "Help & Support",
    url: "/authenticated/agronomy-section/help-support",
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
            <Link href="/authenticated/agronomy-section/dashboard" className="text-sm text-green-600 hover:text-green-700 font-medium">
            <img src={"/logoSmart422.jpg"} className="text-white h-20" />
            </Link>

            </div>
            {/* Small logo when collapsed */}
            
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
