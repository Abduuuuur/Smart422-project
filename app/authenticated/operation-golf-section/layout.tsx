import React from "react"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/sidebar-operation-golf"
import TopNavbar from "@/components/topbar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col w-full">
          <TopNavbar title={""} />
          <main className="flex-1 overflow-auto w-full">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}

