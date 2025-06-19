"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { GuitarIcon as Golf, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

const partners = [
  { name: "TaylorMade", logo: "/placeholder.svg?height=60&width=120" },
  { name: "Callaway", logo: "/placeholder.svg?height=60&width=120" },
  { name: "Titleist", logo: "/placeholder.svg?height=60&width=120" },
  { name: "Ping", logo: "/placeholder.svg?height=60&width=120" },
  { name: "Mizuno", logo: "/placeholder.svg?height=60&width=120" },
  { name: "Wilson", logo: "/placeholder.svg?height=60&width=120" },
  { name: "Cobra", logo: "/placeholder.svg?height=60&width=120" },
  { name: "Cleveland", logo: "/placeholder.svg?height=60&width=120" },
]

export default function Footer() {
  const [currentIndex, setCurrentIndex] = useState(0)

  // Auto-scroll carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % Math.max(1, partners.length - 3))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const footerLinks = {
    product: [
      { name: "Features", href: "#features" },
      { name: "Pricing", href: "#pricing" },
      { name: "API", href: "#api" },
      { name: "Integrations", href: "#integrations" },
    ],
    company: [
      { name: "About Us", href: "#about" },
      { name: "Careers", href: "#careers" },
      { name: "Press", href: "#press" },
      { name: "Blog", href: "#blog" },
    ],
    support: [
      { name: "Help Center", href: "#help" },
      { name: "Documentation", href: "#docs" },
      { name: "Contact Support", href: "#support" },
      { name: "System Status", href: "#status" },
    ],
    legal: [
      { name: "Privacy Policy", href: "#privacy" },
      { name: "Terms of Service", href: "#terms" },
      { name: "Cookie Policy", href: "#cookies" },
      { name: "GDPR", href: "#gdpr" },
    ],
  }

  return (
    
  )
}
