"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Eye, EyeOff, Mail, Lock } from "lucide-react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("agronomy")
  const router = useRouter();
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 items-center">
        {/* Left side - Image/Branding */}
        <div className="hidden lg:block">
          <div className="relative h-[600px] rounded-2xl overflow-hidden">
            <Image
              src="/ball.avif?height=600&width=600"
              alt="Golf course management"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>
              <p className="text-green-100">Continue managing your journey with Smart 422</p>
            </div>
          </div>
        </div>

        {/* Right side - Login Form */}
        <div className="w-full max-w-md mx-auto">
          <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-3xl font-bold text-gray-900 mb-2">Sign In</CardTitle>
              <p className="text-gray-600">Access your golf course management dashboard</p>
            </CardHeader>
            <CardContent>
              {/* Role Selector */}
              <div className="text-center mb-2">
                <span className="text-base font-medium text-gray-700">What is your field?</span>
              </div>
              <div className="flex justify-center gap-3 mb-6">
                <button
                  type="button"
                  className={`px-3 py-1.5 rounded-md text-sm font-medium border transition-colors duration-200 ${role === "agronomy" ? "bg-green-600 text-white border-green-600" : "bg-white text-green-700 border-gray-300 hover:bg-green-50"}`}
                  onClick={() => setRole("agronomy")}
                >
                  Agronomy
                </button>
                <button
                  type="button"
                  className={`px-3 py-1.5 rounded-md text-sm font-medium border transition-colors duration-200 ${role === "greenkeeping" ? "bg-green-600 text-white border-green-600" : "bg-white text-green-700 border-gray-300 hover:bg-green-50"}`}
                  onClick={() => setRole("greenkeeping")}
                >
                  Greenkeeping
                </button>
                <button
                  type="button"
                  className={`px-3 py-1.5 rounded-md text-sm font-medium border transition-colors duration-200 ${role === "operations" ? "bg-green-600 text-white border-green-600" : "bg-white text-green-700 border-gray-300 hover:bg-green-50"}`}
                  onClick={() => setRole("operations")}
                >
                  Operations
                </button>
                <button
                  type="button"
                  className={`px-3 py-1.5 rounded-md text-sm font-medium border transition-colors duration-200 ${role === "golf" ? "bg-green-600 text-white border-green-600" : "bg-white text-green-700 border-gray-300 hover:bg-green-50"}`}
                  onClick={() => setRole("golf")}
                >
                  Golf
                </button>
              </div>
              <form className="space-y-6" onSubmit={e => {
                e.preventDefault();
                let dashboard = "/authenticated/agronomy-section/dashboard";
                if (role === "greenkeeping") dashboard = "/authenticated/greenkeeping-section/dashboard";
                if (role === "operations") dashboard = "/authenticated/operation-farm-section/dashboard";
                if (role === "golf") dashboard = "/authenticated/operation-golf-section/dashboard";
                // TODO: Add authentication logic here
                router.push(dashboard);
              }}>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 h-12 border-gray-200 focus:border-green-500 focus:ring-green-500 rounded-lg"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10 h-12 border-gray-200 focus:border-green-500 focus:ring-green-500 rounded-lg"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 text-green-600 focus:ring-green-500" />
                    <span className="ml-2 text-sm text-gray-600">Remember me</span>
                  </label>
                  <Link href="#" className="text-sm text-green-600 hover:text-green-700 font-medium">
                    Forgot password?
                  </Link>
                </div>
                <div className="mt-6">
                <Button
                  type="submit"
                  className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-[1.02]"
                >
                  Sign In
                </Button>
                </div>
                

                <div className="text-center">
                  <p className="text-gray-600">
                    Don't have an account?{" "}
                    <Link href="/register" className="text-green-600 hover:text-green-700 font-medium">
                      Sign up
                    </Link>
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
