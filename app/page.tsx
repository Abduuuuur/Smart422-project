"use client"
import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Trophy, BarChart3, Users, Calendar, Target, TrendingUp, MapPin, Clock, ArrowRight, Play, Flag, X, Menu, Mail, Phone, Linkedin, Instagram, Twitter, Facebook } from "lucide-react"

const features = [
  {
    icon: Trophy,
    title: "Build Your Program",
    description: "Create comprehensive golf programs tailored to your course's unique needs and player demographics.",
  },
  {
    icon: BarChart3,
    title: "Track Performance",
    description: "Monitor key metrics and analytics to optimize course operations and player satisfaction.",
  },
  {
    icon: Users,
    title: "Clients Management",
    description: "Efficiently manage memberships, bookings, and player profiles in one centralized system.",
  },
  {
    icon: Calendar,
    title: "Tee Time Scheduling",
    description: "Streamline booking processes with intelligent scheduling and automated confirmations.",
  },
 
]
const partners = [
  { name: "TaylorMade", logo: "/uir.png?height=100&width=200" },
  { name: "Callaway", logo: "/adidas.png?height=60&width=120" },
  { name: "Titleist", logo: "/ikea.png?height=60&width=120" },
  { name: "Ping", logo: "/dacia.png?height=60&width=120" },
  { name: "Mizuno", logo: "/sidi.png?height=60&width=120" },
  
]

export default function HomePage() {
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

  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "#features", label: "Features" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ]
  return (
    <div className="min-h-screen bg-white">
      <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div style={{ width: "100px", height: "60px" }} className=" bg-white rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors duration-300">
              <img src={"/logoSmart422.jpg"} className="w-full h-full object-contain" />
            </div>
            
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-medium transition-colors duration-300 hover:text-green-600 ${
                  isScrolled ? "text-gray-700" : "text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="ghost"
              className={`font-medium transition-colors duration-300 ${
                isScrolled
                  ? "text-gray-700 hover:text-green-600 hover:bg-green-50"
                  : "text-white hover:text-green-400 hover:bg-white/10"
              }`}
              asChild
            >
              <Link href="/login">Log In</Link>
            </Button>
            <Button
              className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 rounded-full transition-all duration-300 hover:scale-105"
              asChild
            >
              <Link href="/register">Get Started</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? "text-gray-900" : "text-white"}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? "text-gray-900" : "text-white"}`} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md font-medium transition-colors duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 space-y-2">
                <Link
                  href="/login"
                  className="block px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md font-medium transition-colors duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  className="block px-3 py-2 bg-green-600 text-white hover:bg-green-700 rounded-md font-medium text-center transition-colors duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Modern Gradient Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-green-600 via-brown-800 to-white"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-brown-900/20 via-transparent to-transparent"></div>
          {/* Geometric Pattern Overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-20 w-32 h-32 border border-white/30 rounded-full"></div>
            <div className="absolute top-40 right-32 w-24 h-24 border border-white/20 rounded-full"></div>
            <div className="absolute bottom-32 left-1/4 w-16 h-16 border border-white/25 rounded-full"></div>
            <div className="absolute bottom-20 right-20 w-40 h-40 border border-white/15 rounded-full"></div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left side - Content */}
            <div className="text-white space-y-8">
              {/* Modern Badge */}
              

              {/* Modern Title */}
              <div className="space-y-6 animate-fade-in-up animation-delay-200">
                <h1 className="text-6xl md:text-7xl lg:text-7xl font-black leading-none tracking-tight">
                  <span className="block bg-gradient-to-r from-white via-green-200 to-brown-200 bg-clip-text text-transparent">
                    SMART
                  </span>
                  <span className="block text-white/95 -mt-2">MANAGEMENT</span>
                  <span className="block text-brown-200 -mt-2 text-5xl md:text-6xl lg:text-7xl">REVOLUTION</span>
                </h1>
              </div>

              {/* Modern Subtitle */}
              <div className="space-y-4 animate-fade-in-up animation-delay-400">
                <p className="text-xl md:text-2xl text-white/80 font-light leading-relaxed max-w-2xl">
                Transform your golf, farm, and sports field operations with AI-powered insights, real-time analytics, and intelligent automation.
                </p>
                <p className="text-lg text-brown-200 font-medium">The future of golf, agronomy and operations management is here.</p>
              </div>

              {/* Modern CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-600">
                

                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/30 text-black hover:bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold rounded-2xl transition-all duration-300 hover:scale-105 group"
                  asChild
                >
                  <Link href="/register" className="flex items-center">
                    Let's start the journey
                  </Link>
                </Button>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/20 animate-fade-in-up animation-delay-800">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">500+</div>
                  <div className="text-sm text-white/70">Golf Courses</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">98%</div>
                  <div className="text-sm text-white/70">Satisfaction</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">24/7</div>
                  <div className="text-sm text-white/70">Support</div>
                </div>
              </div>
            </div>

            {/* Right side - Modern Device Mockups */}
            <div className="relative animate-fade-in-up animation-delay-600">
              <div className="relative">
                {/* Main Dashboard Preview */}
                <div className="relative z-10 transform hover:scale-105 transition-transform duration-700">
                  <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/20">
                    <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
                      <div className="bg-gradient-to-r from-green-600 to-brown-800 h-2"></div>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center space-x-3">
                            <div className="w-13 h-12 bg-white rounded-lg">
                            <img src={"/logoSmart422.jpg"} className="w-full h-full object-contain" />
                            </div>
                            <span className="font-bold text-gray-900">SMART 422</span>
                          </div>
                          <div className="flex space-x-2">
                            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4">
                            <div className="w-full h-3 bg-green-200 rounded mb-2"></div>
                            <div className="w-3/4 h-2 bg-green-300 rounded mb-1"></div>
                            <div className="w-1/2 h-2 bg-green-400 rounded"></div>
                          </div>
                          <div className="bg-gradient-to-br from-brown-50 to-brown-100 rounded-xl p-4">
                            <div className="w-full h-8 bg-brown-200 rounded mb-2"></div>
                            <div className="w-full h-2 bg-brown-300 rounded"></div>
                          </div>
                          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
                            <div className="w-full h-3 bg-blue-200 rounded mb-2"></div>
                            <div className="w-2/3 h-2 bg-blue-300 rounded mb-1"></div>
                            <div className="w-1/3 h-2 bg-blue-400 rounded"></div>
                          </div>
                        </div>

                        <div className="bg-gray-50 rounded-xl p-4">
                          <div className="flex justify-between items-center mb-3">
                            <div className="w-24 h-3 bg-gray-300 rounded"></div>
                            <div className="w-16 h-3 bg-green-400 rounded"></div>
                          </div>
                          <div className="space-y-2">
                            <div className="w-full h-2 bg-gray-200 rounded"></div>
                            <div className="w-4/5 h-2 bg-gray-200 rounded"></div>
                            <div className="w-3/5 h-2 bg-gray-200 rounded"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Mobile Preview */}
                <div className="absolute -bottom-8 -left-12 transform rotate-12 hover:rotate-6 transition-transform duration-500 z-20">
                  <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-3 shadow-xl border border-white/20 scale-75">
                    <div className="bg-white rounded-2xl overflow-hidden w-32 h-56">
                      <div className="bg-gradient-to-r from-green-600 to-brown-800 h-1"></div>
                      <div className="p-3 space-y-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-13 h-12 bg-white rounded">
                          <img src={"/logoSmart422.jpg"} className="w-full h-full object-contain" />

                          </div>
                          <div className="w-16 h-2 bg-gray-300 rounded"></div>
                        </div>
                        <div className="space-y-2">
                          <div className="bg-green-100 rounded-lg p-2">
                            <div className="w-full h-1 bg-green-400 rounded mb-1"></div>
                            <div className="w-3/4 h-1 bg-green-300 rounded"></div>
                          </div>
                          <div className="bg-brown-100 rounded-lg p-2">
                            <div className="w-full h-4 bg-brown-300 rounded"></div>
                          </div>
                          <div className="bg-blue-100 rounded-lg p-2">
                            <div className="w-full h-1 bg-blue-400 rounded mb-1"></div>
                            <div className="w-1/2 h-1 bg-blue-300 rounded"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Tablet Preview */}
                <div className="absolute -top-6 -right-8 transform -rotate-12 hover:-rotate-6 transition-transform duration-500 z-30">
                  <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-2 shadow-xl border border-white/20 scale-60">
                    <div className="bg-white rounded-xl overflow-hidden w-40 h-28">
                      <div className="bg-gradient-to-r from-green-600 to-brown-800 h-1"></div>
                      <div className="p-2 space-y-2">
                        <div className="flex justify-between items-center">
                          <div className="w-11 h-10 bg-white rounded">
                          <img src={"/logoSmart422.jpg"} className="w-full h-full object-contain" />

                          </div>
                          <div className="w-8 h-2 bg-green-400 rounded"></div>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="bg-green-100 rounded p-1">
                            <div className="w-full h-3 bg-green-300 rounded"></div>
                          </div>
                          <div className="bg-brown-100 rounded p-1">
                            <div className="w-full h-3 bg-brown-300 rounded"></div>
                          </div>
                        </div>
                        <div className="bg-gray-100 rounded p-1">
                          <div className="w-full h-2 bg-gray-300 rounded mb-1"></div>
                          <div className="w-2/3 h-1 bg-gray-300 rounded"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute top-1/4 -left-8 w-4 h-4 bg-white/20 rounded-full animate-pulse"></div>
                <div className="absolute bottom-1/4 -right-4 w-6 h-6 bg-green-400/30 rounded-full animate-pulse animation-delay-200"></div>
                <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-brown-400/30 rounded-full animate-pulse animation-delay-400"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Modern Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center space-y-2 animate-bounce">
            <span className="text-white/70 text-sm font-medium">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-white via-brown-50/30 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Everything You Need for
              <span className="block bg-gradient-to-r from-green-600 to-brown-800 bg-clip-text text-transparent">
                Modern Golf operations, <br></br> Farms and Sports Fields
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From member management to performance analytics, Smart 422 provides all the tools you need to run successful golf operations, farms, and sports fields.            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:bg-white"
              >
                <CardContent className="p-8">
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-brown-100 rounded-2xl flex items-center justify-center group-hover:from-green-600 group-hover:to-brown-600 transition-all duration-500 group-hover:scale-110">
                        <feature.icon className="w-8 h-8 text-green-600 group-hover:text-white transition-colors duration-500" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-lg">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-green-600 via-brown-800 to-green-800 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 border border-white rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 border border-white rounded-full"></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 border border-white rounded-full"></div>
        </div>

        <div className="max-w-5xl mx-auto text-center px-4 relative z-10">
          <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full mb-8">
            <span className="text-sm font-semibold text-white">🚀 READY TO GET STARTED?</span>
          </div>

          <h2 className="text-5xl md:text-4xl font-bold mb-8 leading-tight">
            Transform your golf operations, farms and sports fields
            <span className="block text-brown-200">Into smart, connected operations.</span>
          </h2>

          <p className="text-lg mb-12 text-white/80 max-w-3xl mx-auto leading-relaxed">
          Join hundreds of golf players, farmers, and sports field managers already using Smart 422 to optimize their operations, increase revenue, and deliver exceptional experiences.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-black hover:bg-white hover:text-brown-900 px-10 py-5 text-xl font-bold rounded-2xl transition-all duration-300 hover:scale-105"
              asChild
            >
              <Link href="/login">SIGN IN</Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          
        </div>
      </section>
      <footer className="bg-gradient-to-r from-green-600 via-brown-800 to-green-800 text-white relative overflow-hidden">
      {/* Partners Carousel */}
      <div className="border-b border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-center text-lg font-semibold text-gray-300 mb-6">
          Preferred by Top Partners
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
              <div className="w-14 h-13 bg-white rounded-lg flex items-center justify-center">
              <img src={"/logoSmart422.jpg"} className="text-white" />
              </div>
              <span className="font-bold text-xl text-white">Smart 422</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
            Revolutionizing golf operations, farm, and sports field management with intelligent tools designed for the modern game. Trusted by over 500 golf players, farmers, and sports field managers worldwide.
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
    </div>
  )
}
