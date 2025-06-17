import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Header from "./components/Header"
import Footer from "./components/Footer"
import { SidebarProvider } from "@/components/ui/sidebar"
const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Smart 422 Digital Golf Course Management",
  description:
    "Revolutionize your golf course operations with intelligent management tools designed for the modern game.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} w-full min-h-screen`}>
        <SidebarProvider defaultOpen={true}>
          <main className="w-full min-h-screen">
            {children}
          </main>
        </SidebarProvider>
      </body>
    </html>
  )
}
