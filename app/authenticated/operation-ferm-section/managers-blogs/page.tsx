"use client"

import { useState } from "react"
import { Search, Calendar, Clock, MessageCircle, Heart, Eye, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

// Sample blog data
const blogPosts = [
  {
    id: 1,
    title: "Implementing AI Technology in Golf Course Management",
    author: "John Smith",
    role: "Technology Manager",
    avatar: "/placeholder.svg?height=40&width=40",
    date: "2024-01-15",
    category: "Tech",
    readTime: "5 min read",
    views: 234,
    likes: 18,
    comments: 7,
    preview:
      "Exploring how artificial intelligence can revolutionize golf course operations, from automated irrigation systems to predictive maintenance...",
    content: `
      <h2>The Future of Golf Course Management</h2>
      <p>Artificial Intelligence is transforming the golf industry in unprecedented ways. Our recent implementation of AI-driven systems has shown remarkable results in course maintenance efficiency and cost reduction.</p>
      
      <h3>Key Benefits We've Observed:</h3>
      <ul>
        <li>30% reduction in water usage through smart irrigation</li>
        <li>Predictive maintenance reducing equipment downtime by 40%</li>
        <li>Enhanced player experience through personalized recommendations</li>
      </ul>
      
      <p>The integration process required careful planning and staff training, but the results speak for themselves. We're now able to maintain optimal course conditions while significantly reducing operational costs.</p>
    `,
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    id: 2,
    title: "New HR Policies for Remote Work Integration",
    author: "Sarah Johnson",
    role: "HR Manager",
    avatar: "/placeholder.svg?height=40&width=40",
    date: "2024-01-12",
    category: "HR",
    readTime: "4 min read",
    views: 189,
    likes: 25,
    comments: 12,
    preview:
      "Adapting our workforce policies to accommodate hybrid work arrangements while maintaining operational excellence...",
    content: `
      <h2>Embracing Flexible Work Arrangements</h2>
      <p>As the workplace continues to evolve, we've developed comprehensive policies to support both remote and on-site work arrangements for our administrative staff.</p>
      
      <h3>New Policy Highlights:</h3>
      <ul>
        <li>Flexible scheduling for administrative roles</li>
        <li>Enhanced communication protocols</li>
        <li>Performance metrics focused on outcomes</li>
        <li>Professional development opportunities for remote workers</li>
      </ul>
      
      <p>These changes have improved employee satisfaction while maintaining our high standards of customer service and operational efficiency.</p>
    `,
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    id: 3,
    title: "Financial Performance Review Q4 2023",
    author: "Michael Chen",
    role: "Finance Manager",
    avatar: "/placeholder.svg?height=40&width=40",
    date: "2024-01-10",
    category: "Finance",
    readTime: "6 min read",
    views: 156,
    likes: 14,
    comments: 5,
    preview: "Analyzing our financial performance and identifying key growth opportunities for the upcoming season...",
    content: `
      <h2>Strong Financial Performance Despite Challenges</h2>
      <p>Q4 2023 showed resilient performance with revenue growth of 12% compared to the previous year, driven by strategic investments in course improvements and member retention programs.</p>
      
      <h3>Key Financial Metrics:</h3>
      <ul>
        <li>Revenue: $2.4M (12% increase)</li>
        <li>Operating expenses: $1.8M (8% increase)</li>
        <li>Net profit margin: 25%</li>
        <li>Member retention rate: 94%</li>
      </ul>
      
      <p>Looking ahead to 2024, we're projecting continued growth with planned investments in technology and facility upgrades.</p>
    `,
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    id: 4,
    title: "Sustainable Course Maintenance Practices",
    author: "David Wilson",
    role: "Operations Manager",
    avatar: "/placeholder.svg?height=40&width=40",
    date: "2024-01-08",
    category: "Operations",
    readTime: "7 min read",
    views: 298,
    likes: 32,
    comments: 15,
    preview:
      "Our journey towards environmental sustainability while maintaining championship-level course conditions...",
    content: `
      <h2>Balancing Excellence with Environmental Responsibility</h2>
      <p>This year we've implemented several sustainable practices that have not only reduced our environmental impact but also improved our operational efficiency.</p>
      
      <h3>Sustainability Initiatives:</h3>
      <ul>
        <li>Native plant integration reducing water needs by 25%</li>
        <li>Organic fertilizer program improving soil health</li>
        <li>Solar-powered irrigation controllers</li>
        <li>Wildlife habitat preservation areas</li>
      </ul>
      
      <p>These initiatives have received positive feedback from members and have positioned us as a leader in sustainable golf course management.</p>
    `,
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    id: 5,
    title: "Strategic Planning for 2024 Season",
    author: "Lisa Rodriguez",
    role: "General Manager",
    avatar: "/placeholder.svg?height=40&width=40",
    date: "2024-01-05",
    category: "Strategy",
    readTime: "8 min read",
    views: 412,
    likes: 45,
    comments: 23,
    preview: "Outlining our strategic priorities and investment plans for the upcoming golf season...",
    content: `
      <h2>Setting the Course for Success in 2024</h2>
      <p>Our strategic planning process has identified key areas for investment and growth that will enhance member experience and drive business results.</p>
      
      <h3>2024 Strategic Priorities:</h3>
      <ul>
        <li>Technology infrastructure upgrades</li>
        <li>Member experience enhancement programs</li>
        <li>Staff development and retention initiatives</li>
        <li>Facility modernization projects</li>
      </ul>
      
      <p>With these strategic investments, we're confident in our ability to deliver exceptional value to our members while achieving our business objectives.</p>
    `,
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    id: 6,
    title: "Equipment Fleet Modernization Update",
    author: "Robert Taylor",
    role: "Maintenance Manager",
    avatar: "/placeholder.svg?height=40&width=40",
    date: "2024-01-03",
    category: "Operations",
    readTime: "5 min read",
    views: 167,
    likes: 19,
    comments: 8,
    preview: "Progress report on our equipment modernization program and its impact on course quality...",
    content: `
      <h2>Investing in Modern Equipment for Better Results</h2>
      <p>Our equipment modernization program has significantly improved course maintenance efficiency and quality standards.</p>
      
      <h3>Recent Equipment Additions:</h3>
      <ul>
        <li>GPS-guided mowing systems for precision cutting</li>
        <li>Electric utility vehicles reducing emissions</li>
        <li>Advanced irrigation monitoring equipment</li>
        <li>Automated sand bunker maintenance tools</li>
      </ul>
      
      <p>The investment has already shown returns through reduced labor costs and improved course conditions that our members have noticed and appreciated.</p>
    `,
    image: "/placeholder.svg?height=200&width=400",
  },
]

const categories = ["All", "Tech", "HR", "Finance", "Operations", "Strategy"]
const authors = ["All", ...Array.from(new Set(blogPosts.map((post) => post.author)))]

export default function ManagersBlogsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedAuthor, setSelectedAuthor] = useState("All")
  const [selectedBlog, setSelectedBlog] = useState<(typeof blogPosts)[0] | null>(null)
  const [newComment, setNewComment] = useState("")

  // Filter blogs based on search and filters
  const filteredBlogs = blogPosts.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.preview.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || blog.category === selectedCategory
    const matchesAuthor = selectedAuthor === "All" || blog.author === selectedAuthor

    return matchesSearch && matchesCategory && matchesAuthor
  })

  const handleAddComment = () => {
    if (newComment.trim()) {
      // In a real app, this would send to backend
      console.log("Adding comment:", newComment)
      setNewComment("")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Topbar */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Managers Blogs</h1>
            <p className="text-gray-600 mt-1">Insights and updates from our management team</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-green-100 text-green-700">
              {filteredBlogs.length} Articles
            </Badge>
          </div>
        </div>
      </div>

      {/* Breadcrumbs */}
      

      <div className="p-6">
        {/* Search and Filters */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search blogs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedAuthor} onValueChange={setSelectedAuthor}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Author" />
            </SelectTrigger>
            <SelectContent>
              {authors.map((author) => (
                <SelectItem key={author} value={author}>
                  {author}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.map((blog) => (
            <Card
              key={blog.id}
              className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-3">
                  <Badge
                    variant="secondary"
                    className={`
                      ${blog.category === "Tech" ? "bg-blue-100 text-blue-700" : ""}
                      ${blog.category === "HR" ? "bg-purple-100 text-purple-700" : ""}
                      ${blog.category === "Finance" ? "bg-green-100 text-green-700" : ""}
                      ${blog.category === "Operations" ? "bg-orange-100 text-orange-700" : ""}
                      ${blog.category === "Strategy" ? "bg-red-100 text-red-700" : ""}
                    `}
                  >
                    <Tag className="h-3 w-3 mr-1" />
                    {blog.category}
                  </Badge>
                  <span className="text-sm text-gray-500">{blog.readTime}</span>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 mb-2">{blog.title}</h3>

                <div className="flex items-center gap-3 mb-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={blog.avatar || "/placeholder.svg"} />
                    <AvatarFallback>
                      {blog.author
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{blog.author}</p>
                    <p className="text-xs text-gray-500">{blog.role}</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <p className="text-gray-600 text-sm line-clamp-3 mb-4">{blog.preview}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(blog.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      {blog.views}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Heart className="h-4 w-4" />
                      {blog.likes}
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" />
                      {blog.comments}
                    </div>
                  </div>

                  <Button size="sm" onClick={() => setSelectedBlog(blog)} className="bg-green-600 hover:bg-green-700">
                    Read More
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredBlogs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No blogs found matching your criteria.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("All")
                setSelectedAuthor("All")
              }}
              className="mt-4"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>

      {/* Blog Detail Modal */}
      <Dialog open={!!selectedBlog} onOpenChange={() => setSelectedBlog(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedBlog && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={selectedBlog.avatar || "/placeholder.svg"} />
                    <AvatarFallback>
                      {selectedBlog.author
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-gray-900">{selectedBlog.author}</p>
                    <p className="text-sm text-gray-500">{selectedBlog.role}</p>
                  </div>
                  <div className="ml-auto">
                    <Badge
                      variant="secondary"
                      className={`
                        ${selectedBlog.category === "Tech" ? "bg-blue-100 text-blue-700" : ""}
                        ${selectedBlog.category === "HR" ? "bg-purple-100 text-purple-700" : ""}
                        ${selectedBlog.category === "Finance" ? "bg-green-100 text-green-700" : ""}
                        ${selectedBlog.category === "Operations" ? "bg-orange-100 text-orange-700" : ""}
                        ${selectedBlog.category === "Strategy" ? "bg-red-100 text-red-700" : ""}
                      `}
                    >
                      {selectedBlog.category}
                    </Badge>
                  </div>
                </div>

                <DialogTitle className="text-2xl font-bold text-gray-900 mb-4">{selectedBlog.title}</DialogTitle>

                <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(selectedBlog.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {selectedBlog.readTime}
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {selectedBlog.views} views
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="h-4 w-4" />
                    {selectedBlog.likes} likes
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-6">
                <img
                  src={selectedBlog.image || "/placeholder.svg"}
                  alt={selectedBlog.title}
                  className="w-full h-64 object-cover rounded-lg"
                />

                <div
                  className="prose prose-gray max-w-none"
                  dangerouslySetInnerHTML={{ __html: selectedBlog.content }}
                />

                {/* Comments Section */}
                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold mb-4">Comments ({selectedBlog.comments})</h3>

                  <div className="space-y-4 mb-6">
                    {/* Sample comments */}
                    <div className="flex gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>JD</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="bg-gray-50 rounded-lg p-3">
                          <p className="font-medium text-sm">John Doe</p>
                          <p className="text-gray-700 text-sm">
                            Great insights! This will definitely help us improve our operations.
                          </p>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>AM</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="bg-gray-50 rounded-lg p-3">
                          <p className="font-medium text-sm">Alice Miller</p>
                          <p className="text-gray-700 text-sm">
                            Thanks for sharing this update. Looking forward to seeing the results.
                          </p>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">5 hours ago</p>
                      </div>
                    </div>
                  </div>

                  {/* Add Comment */}
                  <div className="flex gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>You</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <Textarea
                        placeholder="Add a comment..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        className="mb-2"
                      />
                      <Button
                        size="sm"
                        onClick={handleAddComment}
                        disabled={!newComment.trim()}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        Post Comment
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
