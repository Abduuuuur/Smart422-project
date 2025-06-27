"use client"

import type React from "react"

import { useState } from "react"
import {
  Search,
  Plus,
  Send,
  Download,
  Play,
  FileText,
  Video,
  HelpCircle,
  Mail,
  Phone,
  Clock,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  Filter,
  Upload,
  X,
  CheckCircle,
  Package,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Alert, AlertDescription } from "@/components/ui/alert"

// Sample FAQ data
const faqData = [
  {
    id: 1,
    category: "Account",
    question: "How do I reset my password?",
    answer:
      "To reset your password, go to the login page and click 'Forgot Password'. Enter your email address and follow the instructions sent to your email.",
    isOpen: false,
  },
  {
    id: 2,
    category: "My Course",
    question: "How do I update my course boundaries?",
    answer:
      "Navigate to My Course > Geospatial Data > Boundary Editor. You can draw new boundaries or upload a KML/GeoJSON file with your course layout.",
    isOpen: false,
  },
  {
    id: 3,
    category: "Irrigation",
    question: "Why aren't my irrigation sensors showing data?",
    answer:
      "Check if your sensors are properly connected and have battery power. Ensure they're within range of your gateway device. If issues persist, contact support.",
    isOpen: false,
  },
  {
    id: 4,
    category: "Reports",
    question: "How do I schedule automated reports?",
    answer:
      "Go to Generate Reports, select your report type, click 'Schedule', choose frequency (daily/weekly/monthly), and set your delivery preferences.",
    isOpen: false,
  },
  {
    id: 5,
    category: "Performance",
    question: "What metrics are included in the Performance Tracker?",
    answer:
      "The Performance Tracker includes turf health scores, water usage efficiency, maintenance costs, weather impact analysis, and comparative benchmarks.",
    isOpen: false,
  },
  {
    id: 6,
    category: "Machinery",
    question: "How do I add new equipment to my fleet?",
    answer:
      "Navigate to Machinery Fleet, click 'Add Equipment', fill in the equipment details including make, model, purchase date, and maintenance schedule.",
    isOpen: false,
  },
]

// Sample documentation data
const documentationData = [
  {
    id: 1,
    title: "Getting Started Guide",
    type: "PDF",
    module: "General",
    description: "Complete guide to setting up your Smart 422 account and initial configuration.",
    size: "2.5 MB",
    downloads: 1250,
  },
  {
    id: 2,
    title: "Irrigation System Setup",
    type: "Video",
    module: "Irrigation",
    description: "Step-by-step video tutorial for configuring your irrigation sensors and schedules.",
    duration: "15:30",
    views: 890,
  },
  {
    id: 3,
    title: "Performance Analytics Deep Dive",
    type: "PDF",
    module: "Performance",
    description: "Advanced guide to understanding and interpreting your course performance metrics.",
    size: "4.1 MB",
    downloads: 675,
  },
  {
    id: 4,
    title: "Mobile App Tutorial",
    type: "Video",
    module: "General",
    description: "How to use the Smart 422 mobile app for field data collection and monitoring.",
    duration: "12:45",
    views: 1100,
  },
  {
    id: 5,
    title: "Sensor Troubleshooting",
    type: "Document",
    module: "Sensors",
    description: "Common sensor issues and their solutions, including calibration procedures.",
    size: "1.8 MB",
    downloads: 445,
  },
  {
    id: 6,
    title: "Report Customization",
    type: "PDF",
    module: "Reports",
    description: "Learn how to create custom reports and dashboards for your specific needs.",
    size: "3.2 MB",
    downloads: 320,
  },
]

export default function HelpSupportPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [faqs, setFaqs] = useState(faqData)
  const [selectedModule, setSelectedModule] = useState("All")
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    file: null as File | null,
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [showLiveChat, setShowLiveChat] = useState(false)

  // FAQ filtering
  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || faq.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // Documentation filtering
  const filteredDocs = documentationData.filter((doc) => {
    return selectedModule === "All" || doc.module === selectedModule
  })

  const toggleFaq = (id: number) => {
    setFaqs(faqs.map((faq) => (faq.id === id ? { ...faq, isOpen: !faq.isOpen } : faq)))
  }

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setContactForm({ name: "", email: "", subject: "", message: "", file: null })
    }, 3000)
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setContactForm({ ...contactForm, file })
    }
  }

  const removeFile = () => {
    setContactForm({ ...contactForm, file: null })
  }

  const categories = ["All", ...Array.from(new Set(faqData.map((faq) => faq.category)))]
  const modules = ["All", ...Array.from(new Set(documentationData.map((doc) => doc.module)))]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Topbar */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">


          <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-purple-600" />
                Help & Support
              </h1>
              <p className="text-gray-600 mt-1">Get help and find answers to your questions</p>
            </div>

          <div className="flex items-center gap-4">
            <Badge variant="outline" className="text-green-700 border-green-200">
              <Clock className="h-3 w-3 mr-1" />
              24/7 Support
            </Badge>
          </div>
        </div>
      </div>

      

      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          {/* What's New Section */}
          <Card className="mb-6 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                  <HelpCircle className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-green-800">What's New</h3>
                  <p className="text-sm text-green-700">
                    New irrigation scheduling features and mobile app updates are now available!
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Main Content Tabs */}
          <Tabs defaultValue="faqs" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="faqs" className="flex items-center gap-2">
                <HelpCircle className="h-4 w-4" />
                FAQs
              </TabsTrigger>
              <TabsTrigger value="contact" className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Contact Support
              </TabsTrigger>
              <TabsTrigger value="documentation" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Documentation
              </TabsTrigger>
            </TabsList>

            {/* FAQs Tab */}
            <TabsContent value="faqs" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Frequently Asked Questions</CardTitle>
                  <CardDescription>Find quick answers to common questions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Search and Filter */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        placeholder="Search FAQs..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="w-full sm:w-48">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* FAQ List */}
                  <div className="space-y-3">
                    {filteredFaqs.map((faq) => (
                      <Collapsible key={faq.id} open={faq.isOpen} onOpenChange={() => toggleFaq(faq.id)}>
                        <CollapsibleTrigger asChild>
                          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors">
                            <div className="flex items-center gap-3">
                              <Badge variant="secondary" className="text-xs">
                                {faq.category}
                              </Badge>
                              <span className="font-medium text-gray-900">{faq.question}</span>
                            </div>
                            {faq.isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                          </div>
                        </CollapsibleTrigger>
                        <CollapsibleContent className="px-4 pb-4">
                          <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                        </CollapsibleContent>
                      </Collapsible>
                    ))}
                  </div>

                  {filteredFaqs.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <HelpCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>No FAQs found matching your search.</p>
                    </div>
                  )}

                  {/* Suggest Question */}
                  <div className="pt-4 border-t">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="w-full sm:w-auto">
                          <Plus className="h-4 w-4 mr-2" />
                          Suggest a Question
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Suggest a New FAQ</DialogTitle>
                          <DialogDescription>
                            Help us improve by suggesting a question that should be added to our FAQ section.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="suggested-question">Question</Label>
                            <Input id="suggested-question" placeholder="What would you like to know?" />
                          </div>
                          <div>
                            <Label htmlFor="question-category">Category</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select category" />
                              </SelectTrigger>
                              <SelectContent>
                                {categories
                                  .filter((cat) => cat !== "All")
                                  .map((category) => (
                                    <SelectItem key={category} value={category}>
                                      {category}
                                    </SelectItem>
                                  ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <Button className="w-full">Submit Suggestion</Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Contact Support Tab */}
            <TabsContent value="contact" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Contact Form */}
                <div className="lg:col-span-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Contact Support</CardTitle>
                      <CardDescription>Send us a message and we'll get back to you within 24 hours</CardDescription>
                    </CardHeader>
                    <CardContent>
                      {isSubmitted ? (
                        <Alert className="border-green-200 bg-green-50">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <AlertDescription className="text-green-800">
                            Your message has been sent successfully! We'll get back to you within 24 hours.
                          </AlertDescription>
                        </Alert>
                      ) : (
                        <form onSubmit={handleContactSubmit} className="space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="name">Name *</Label>
                              <Input
                                id="name"
                                required
                                value={contactForm.name}
                                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                                placeholder="Your full name"
                              />
                            </div>
                            <div>
                              <Label htmlFor="email">Email *</Label>
                              <Input
                                id="email"
                                type="email"
                                required
                                value={contactForm.email}
                                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                                placeholder="your.email@example.com"
                              />
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="subject">Subject *</Label>
                            <Input
                              id="subject"
                              required
                              value={contactForm.subject}
                              onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                              placeholder="Brief description of your issue"
                            />
                          </div>
                          <div>
                            <Label htmlFor="message">Message *</Label>
                            <Textarea
                              id="message"
                              required
                              rows={5}
                              value={contactForm.message}
                              onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                              placeholder="Please describe your issue in detail..."
                            />
                          </div>
                          <div>
                            <Label htmlFor="file">Attachment (Optional)</Label>
                            <div className="mt-2">
                              {contactForm.file ? (
                                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                                  <FileText className="h-4 w-4 text-gray-500" />
                                  <span className="text-sm text-gray-700">{contactForm.file.name}</span>
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={removeFile}
                                    className="ml-auto"
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                </div>
                              ) : (
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                                  <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                                  <p className="text-sm text-gray-600 mb-2">Upload screenshots or documents</p>
                                  <Input
                                    type="file"
                                    onChange={handleFileUpload}
                                    accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                                    className="hidden"
                                    id="file-upload"
                                  />
                                  <Label htmlFor="file-upload" className="cursor-pointer">
                                    <Button type="button" variant="outline" size="sm">
                                      Choose File
                                    </Button>
                                  </Label>
                                </div>
                              )}
                            </div>
                          </div>
                          <Button type="submit" className="w-full">
                            <Send className="h-4 w-4 mr-2" />
                            Send Message
                          </Button>
                        </form>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Contact Information */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Response Time</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm">Critical Issues: 2-4 hours</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="h-2 w-2 bg-yellow-500 rounded-full"></div>
                          <span className="text-sm">General Support: 24 hours</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                          <span className="text-sm">Feature Requests: 3-5 days</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Contact Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-green-600" />
                        <div>
                          <p className="font-medium">Email Support</p>
                          <p className="text-sm text-gray-600">support@smart422.com</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="h-5 w-5 text-green-600" />
                        <div>
                          <p className="font-medium">Phone Support</p>
                          <p className="text-sm text-gray-600">+212 5 35 58 82 18</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="h-5 w-5 text-green-600" />
                        <div>
                          <p className="font-medium">Business Hours</p>
                          <p className="text-sm text-gray-600">Mon-Fri: 8AM-6PM EST</p>
                          <p className="text-sm text-gray-600">Sat-Sun: 10AM-4PM EST</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Documentation Tab */}
            <TabsContent value="documentation" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>User Documentation & Tutorials</CardTitle>
                  <CardDescription>
                    Access guides, tutorials, and documentation for all platform features
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Filter */}
                  <div className="flex items-center gap-4">
                    <Filter className="h-4 w-4 text-gray-500" />
                    <Select value={selectedModule} onValueChange={setSelectedModule}>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="Filter by module" />
                      </SelectTrigger>
                      <SelectContent>
                        {modules.map((module) => (
                          <SelectItem key={module} value={module}>
                            {module}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Documentation Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredDocs.map((doc) => (
                      <Card key={doc.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                              {doc.type === "Video" ? (
                                <Video className="h-5 w-5 text-green-600" />
                              ) : (
                                <FileText className="h-5 w-5 text-green-600" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-gray-900 mb-1">{doc.title}</h3>
                              <p className="text-sm text-gray-600 mb-2 line-clamp-2">{doc.description}</p>
                              <div className="flex items-center gap-2 mb-3">
                                <Badge variant="outline" className="text-xs">
                                  {doc.module}
                                </Badge>
                                <Badge variant="secondary" className="text-xs">
                                  {doc.type}
                                </Badge>
                              </div>
                              <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                                {doc.type === "Video" ? (
                                  <span>
                                    {doc.duration} • {doc.views} views
                                  </span>
                                ) : (
                                  <span>
                                    {doc.size} • {doc.downloads} downloads
                                  </span>
                                )}
                              </div>
                              <Button size="sm" className="w-full">
                                {doc.type === "Video" ? (
                                  <>
                                    <Play className="h-3 w-3 mr-2" />
                                    Watch
                                  </>
                                ) : (
                                  <>
                                    <Download className="h-3 w-3 mr-2" />
                                    Download
                                  </>
                                )}
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {filteredDocs.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>No documentation found for the selected module.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Floating Live Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setShowLiveChat(!showLiveChat)}
          className="rounded-full h-14 w-14 shadow-lg bg-green-600 hover:bg-green-700"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
        {showLiveChat && (
          <Card className="absolute bottom-16 right-0 w-80 shadow-xl">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Live Chat</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setShowLiveChat(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <CardDescription>Chat with our support team</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 rounded-lg p-3 mb-3">
                <p className="text-sm text-gray-600">👋 Hi! I'm here to help. What can I assist you with today?</p>
              </div>
              <div className="flex gap-2">
                <Input placeholder="Type your message..." className="flex-1" />
                <Button size="sm">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
