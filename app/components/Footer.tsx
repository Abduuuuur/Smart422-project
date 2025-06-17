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
    <footer className="bg-gradient-to-r from-green-600 via-brown-800 to-green-800 text-white relative overflow-hidden">
      {/* Partners Carousel */}
      <div className="border-b border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-center text-lg font-semibold text-gray-300 mb-6">
            Trusted by Leading Golf Equipment Partners
          </h3>
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / 4)}%)`,
                width: `${(partners.length * 100) / 4}%`,
              }}
            >
              {partners.map((partner, index) => (
                <div key={index} className="flex-shrink-0 w-1/4 px-4 flex items-center justify-center">
                  <div className="bg-white rounded-lg p-4 hover:shadow-lg transition-shadow duration-300 w-full max-w-[150px] h-16 flex items-center justify-center">
                    <Image
                      src={partner.logo || "/placeholder.svg"}
                      alt={`${partner.name} logo`}
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel indicators */}
          <div className="flex justify-center mt-4 space-x-2">
            {Array.from({ length: Math.max(1, partners.length - 3) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  index === currentIndex ? "bg-green-500" : "bg-gray-600"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <Golf className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl text-white">Smart 422</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Revolutionizing golf course management with intelligent tools designed for the modern game. Trusted by
              over 500+ golf courses worldwide.
            </p>

            {/* Contact Information */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="w-5 h-5 text-green-500" />
                <a href="mailto:info@smart422.com" className="hover:text-green-400 transition-colors duration-300">
                  smart422@smart422.com
                </a>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="w-5 h-5 text-green-500" />
                <a href="tel:+1-555-422-GOLF" className="hover:text-green-400 transition-colors duration-300">
                  +212 66 66 66 66
                </a>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="w-5 h-5 text-green-500" />
                <span>Adresse</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex space-x-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-300 hover:text-green-400 transition-colors duration-300">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-300 hover:text-green-400 transition-colors duration-300">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-300 hover:text-green-400 transition-colors duration-300">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-5 pt-5 flex flex-col md:flex-row justify-center items-center">
          <p className="text-gray-400 text-sm">© 2024 Smart 422 Digital Golf Course Management. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
