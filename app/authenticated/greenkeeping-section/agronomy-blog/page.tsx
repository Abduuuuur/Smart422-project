"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Radio,
  Recycle,
  Droplets,
  Search,
  TrendingUp,
  MessageSquare,
  Calendar,
  Play,
  Download,
  Phone,
  Clock,
  Plus,
  Headphones,
  Pause,
  Volume2,
  Eye,
  Edit,
  Filter,
  FileText,
  Video,
  Award,
} from "lucide-react"

const breadcrumbItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Agronomy Blog", href: "/dashboard/agronomy-blog" },
]

interface RadioEpisode {
  id: string
  title: string
  duration: string
  date: string
  tags: string[]
  description: string
  audioUrl: string
  plays: number
}

interface BlogPost {
  id: string
  title: string
  summary: string
  content: string
  author: string
  date: string
  tags: string[]
  thumbnail: string
  views: number
}

interface IrrigationPost {
  id: string
  title: string
  summary: string
  content: string
  author: string
  date: string
  tags: string[]
  category: "maintenance" | "new-tech" | "troubleshooting" | "installation"
  thumbnail: string
  views: number
  hasVideo: boolean
  hasPDF: boolean
}

interface PopularPost {
  id: string
  title: string
  type: "radio" | "feraille" | "irrigation"
  views: number
  date: string
  author: string
}

export default function AgronomyBlogPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("radio-interne")
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null)
  const [filterCategory, setFilterCategory] = useState<string>("all")

  // Dialog states
  const [isRadioDialogOpen, setIsRadioDialogOpen] = useState(false)
  const [isFerailleDialogOpen, setIsFerailleDialogOpen] = useState(false)
  const [isIrrigationDialogOpen, setIsIrrigationDialogOpen] = useState(false)

  // Radio Episodes Data
  const [episodes, setEpisodes] = useState<RadioEpisode[]>([
    {
      id: "1",
      title: "Irrigation Efficiency in Summer Heat",
      duration: "25:30",
      date: "2024-01-15",
      tags: ["irrigation", "summer", "efficiency"],
      description: "Tips and techniques for maintaining optimal irrigation during peak summer months.",
      audioUrl: "/audio/episode1.mp3",
      plays: 245,
    },
    {
      id: "2",
      title: "Turf Health Monitoring Systems",
      duration: "18:45",
      date: "2024-01-10",
      tags: ["turf health", "monitoring", "technology"],
      description: "Latest developments in automated turf health monitoring and sensor technology.",
      audioUrl: "/audio/episode2.mp3",
      plays: 189,
    },
    {
      id: "3",
      title: "Sustainable Golf Course Management",
      duration: "32:15",
      date: "2024-01-05",
      tags: ["sustainability", "environment", "management"],
      description: "Exploring eco-friendly practices for modern golf course operations.",
      audioUrl: "/audio/episode3.mp3",
      plays: 312,
    },
  ])

  // Blog Feraille Data
  const [feraillePosts, setFeraillePosts] = useState<BlogPost[]>([
    {
      id: "1",
      title: "Recycling Old Golf Cart Batteries",
      summary: "Learn how to properly dispose of and recycle golf cart batteries while recovering valuable materials.",
      content: "Full article content here...",
      author: "Mansour idrissi",
      date: "2024-01-12",
      tags: ["recyclage", "batteries", "golf carts"],
      thumbnail: "/placeholder.svg?height=200&width=300",
      views: 156,
    },
    {
      id: "2",
      title: "Repurposing Irrigation Pipes",
      summary: "Creative ways to reuse old irrigation pipes for other golf course maintenance projects.",
      content: "Full article content here...",
      author: "Asmae khechni",
      date: "2024-01-08",
      tags: ["recyclage", "irrigation", "matériel"],
      thumbnail: "/placeholder.svg?height=200&width=300",
      views: 203,
    },
    {
      id: "3",
      title: "Scrap Metal Collection Best Practices",
      summary: "Guidelines for collecting and sorting scrap metal from golf course equipment maintenance.",
      content: "Full article content here...",
      author: "Ayoub khayri",
      date: "2024-01-05",
      tags: ["scrap metal", "equipment", "maintenance"],
      thumbnail: "/placeholder.svg?height=200&width=300",
      views: 89,
    },
  ])

  // Irrigation Posts Data
  const [irrigationPosts, setIrrigationPosts] = useState<IrrigationPost[]>([
    {
      id: "1",
      title: "Smart Valve Technology Integration",
      summary: "How to integrate smart valves with existing irrigation systems for better water management.",
      content: "Full article content here...",
      author: "Ahmed azami",
      date: "2024-01-14",
      tags: ["smart valves", "automation", "water management"],
      category: "new-tech",
      thumbnail: "/placeholder.svg?height=200&width=300",
      views: 342,
      hasVideo: true,
      hasPDF: false,
    },
    {
      id: "2",
      title: "Pipe Maintenance Schedule Guide",
      summary: "Comprehensive guide for maintaining irrigation pipes throughout the golf season.",
      content: "Full article content here...",
      author: "Jalil abderrazzaq",
      date: "2024-01-11",
      tags: ["pipes", "maintenance", "schedule"],
      category: "maintenance",
      thumbnail: "/placeholder.svg?height=200&width=300",
      views: 198,
      hasVideo: false,
      hasPDF: true,
    },
    {
      id: "3",
      title: "Sensor Calibration Best Practices",
      summary: "Step-by-step guide for calibrating soil moisture and weather sensors.",
      content: "Full article content here...",
      author: "Dahbi Nourredine",
      date: "2024-01-09",
      tags: ["sensors", "calibration", "monitoring"],
      category: "maintenance",
      thumbnail: "/placeholder.svg?height=200&width=300",
      views: 267,
      hasVideo: true,
      hasPDF: true,
    },
  ])

  // Popular Posts Data
  const popularPosts: PopularPost[] = [
    {
      id: "1",
      title: "Smart Valve Technology Integration",
      type: "irrigation",
      views: 342,
      date: "2024-01-14",
      author: "Lamyae Baraka",
    },
    {
      id: "2",
      title: "Sustainable Golf Course Management",
      type: "radio",
      views: 312,
      date: "2024-01-05",
      author: "Abdellah chafi",
    },
    {
      id: "3",
      title: "Sensor Calibration Best Practices",
      type: "irrigation",
      views: 267,
      date: "2024-01-09",
      author: "Brahim redad",
    },
    {
      id: "4",
      title: "Irrigation Efficiency in Summer Heat",
      type: "radio",
      views: 245,
      date: "2024-01-15",
      author: "Mouaad qasmi",
    },
    {
      id: "5",
      title: "Repurposing Irrigation Pipes",
      type: "feraille",
      views: 203,
      date: "2024-01-08",
      author: "Mohamed fizari",
    },
  ]

  // Form states
  const [newEpisode, setNewEpisode] = useState({
    title: "",
    description: "",
    tags: "",
    audioFile: null as File | null,
  })

  const [newFeraillePost, setNewFeraillePost] = useState({
    title: "",
    summary: "",
    content: "",
    tags: "",
    thumbnail: null as File | null,
  })

  const [newIrrigationPost, setNewIrrigationPost] = useState({
    title: "",
    summary: "",
    content: "",
    tags: "",
    category: "maintenance" as IrrigationPost["category"],
    thumbnail: null as File | null,
    videoFile: null as File | null,
    pdfFile: null as File | null,
  })

  // Filter functions
  const filteredEpisodes = episodes.filter(
    (episode) =>
      episode.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      episode.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const filteredFeraillePosts = feraillePosts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const filteredIrrigationPosts = irrigationPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesCategory = filterCategory === "all" || post.category === filterCategory

    return matchesSearch && matchesCategory
  })

  // Handler functions
  const handlePlay = (episodeId: string) => {
    setCurrentlyPlaying(currentlyPlaying === episodeId ? null : episodeId)
  }

  const handleAddEpisode = () => {
    if (newEpisode.title && newEpisode.audioFile) {
      const episode: RadioEpisode = {
        id: Date.now().toString(),
        title: newEpisode.title,
        duration: "00:00",
        date: new Date().toISOString().split("T")[0],
        tags: newEpisode.tags.split(",").map((tag) => tag.trim()),
        description: newEpisode.description,
        audioUrl: URL.createObjectURL(newEpisode.audioFile),
        plays: 0,
      }
      setEpisodes([episode, ...episodes])
      setNewEpisode({ title: "", description: "", tags: "", audioFile: null })
      setIsRadioDialogOpen(false)
    }
  }

  const handleAddFeraillePost = () => {
    if (newFeraillePost.title && newFeraillePost.summary) {
      const post: BlogPost = {
        id: Date.now().toString(),
        title: newFeraillePost.title,
        summary: newFeraillePost.summary,
        content: newFeraillePost.content,
        author: "Current User",
        date: new Date().toISOString().split("T")[0],
        tags: newFeraillePost.tags.split(",").map((tag) => tag.trim()),
        thumbnail: newFeraillePost.thumbnail
          ? URL.createObjectURL(newFeraillePost.thumbnail)
          : "/placeholder.svg?height=200&width=300",
        views: 0,
      }
      setFeraillePosts([post, ...feraillePosts])
      setNewFeraillePost({ title: "", summary: "", content: "", tags: "", thumbnail: null })
      setIsFerailleDialogOpen(false)
    }
  }

  const handleAddIrrigationPost = () => {
    if (newIrrigationPost.title && newIrrigationPost.summary) {
      const post: IrrigationPost = {
        id: Date.now().toString(),
        title: newIrrigationPost.title,
        summary: newIrrigationPost.summary,
        content: newIrrigationPost.content,
        author: "Current User",
        date: new Date().toISOString().split("T")[0],
        tags: newIrrigationPost.tags.split(",").map((tag) => tag.trim()),
        category: newIrrigationPost.category,
        thumbnail: newIrrigationPost.thumbnail
          ? URL.createObjectURL(newIrrigationPost.thumbnail)
          : "/placeholder.svg?height=200&width=300",
        views: 0,
        hasVideo: !!newIrrigationPost.videoFile,
        hasPDF: !!newIrrigationPost.pdfFile,
      }
      setIrrigationPosts([post, ...irrigationPosts])
      setNewIrrigationPost({
        title: "",
        summary: "",
        content: "",
        tags: "",
        category: "maintenance",
        thumbnail: null,
        videoFile: null,
        pdfFile: null,
      })
      setIsIrrigationDialogOpen(false)
    }
  }

  // Utility functions
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "new-tech":
        return "bg-blue-100 text-blue-800"
      case "maintenance":
        return "bg-green-100 text-green-800"
      case "troubleshooting":
        return "bg-red-100 text-red-800"
      case "installation":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "radio":
        return <Radio className="h-3 w-3" />
      case "feraille":
        return <Recycle className="h-3 w-3" />
      case "irrigation":
        return <Droplets className="h-3 w-3" />
      default:
        return null
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "radio":
        return "bg-blue-100 text-blue-800"
      case "feraille":
        return "bg-orange-100 text-orange-800"
      case "irrigation":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
         <Edit className="w-6 h-6 text-green-600"/>
         Greenkeeping Blog
        </h1>
        <p className="text-gray-600 mt-1">Stay updated with the latest insights, tips, and resources for golf course management</p>
    </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Search Bar */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search articles, episodes, or topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          {/* Blog Sections Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="radio-interne" className="flex items-center gap-2">
                <Radio className="h-4 w-4" />
                <span className="hidden sm:inline">Radio Interne</span>
              </TabsTrigger>
              <TabsTrigger value="blog-feraille" className="flex items-center gap-2">
                <Recycle className="h-4 w-4" />
                <span className="hidden sm:inline">Blog Feraille</span>
              </TabsTrigger>
              <TabsTrigger value="blog-irrigation" className="flex items-center gap-2">
                <Droplets className="h-4 w-4" />
                <span className="hidden sm:inline">Blog Irrigation</span>
              </TabsTrigger>
            </TabsList>

            {/* Radio Interne Tab */}
            <TabsContent value="radio-interne">
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Headphones className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">Radio Interne</h3>
                      <p className="text-sm text-muted-foreground">Internal podcast episodes and audio content</p>
                    </div>
                  </div>

                  <Dialog open={isRadioDialogOpen} onOpenChange={setIsRadioDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-green-600 hover:bg-green-700">
                        <Plus className="h-4 w-4 mr-2" />
                        New Episode
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                      <DialogHeader>
                        <DialogTitle>Add New Radio Episode</DialogTitle>
                        <DialogDescription>Upload a new audio episode to the internal radio</DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="episode-title">Episode Title *</Label>
                          <Input
                            id="episode-title"
                            value={newEpisode.title}
                            onChange={(e) => setNewEpisode({ ...newEpisode, title: e.target.value })}
                            placeholder="Enter episode title"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="episode-description">Description</Label>
                          <Textarea
                            id="episode-description"
                            value={newEpisode.description}
                            onChange={(e) => setNewEpisode({ ...newEpisode, description: e.target.value })}
                            placeholder="Brief description of the episode content"
                            rows={3}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="episode-tags">Tags</Label>
                          <Input
                            id="episode-tags"
                            value={newEpisode.tags}
                            onChange={(e) => setNewEpisode({ ...newEpisode, tags: e.target.value })}
                            placeholder="irrigation, turf health, news (comma separated)"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="audio-file">Audio File *</Label>
                          <Input
                            id="audio-file"
                            type="file"
                            accept="audio/*"
                            onChange={(e) => setNewEpisode({ ...newEpisode, audioFile: e.target.files?.[0] || null })}
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsRadioDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={handleAddEpisode} className="bg-green-600 hover:bg-green-700">
                          Upload Episode
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>

                {/* Episodes List */}
                <div className="grid gap-4">
                  {filteredEpisodes.map((episode) => (
                    <Card key={episode.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-semibold text-lg truncate">{episode.title}</h4>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Clock className="h-4 w-4" />
                                {episode.duration}
                              </div>
                            </div>

                            <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{episode.description}</p>

                            <div className="flex items-center gap-4 mb-3">
                              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Calendar className="h-4 w-4" />
                                {new Date(episode.date).toLocaleDateString()}
                              </div>
                              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Play className="h-4 w-4" />
                                {episode.plays} plays
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                              {episode.tags.map((tag) => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="flex flex-col gap-2">
                            <Button
                              onClick={() => handlePlay(episode.id)}
                              className={`${
                                currentlyPlaying === episode.id
                                  ? "bg-green-600 hover:bg-green-700"
                                  : "bg-blue-600 hover:bg-blue-700"
                              }`}
                            >
                              {currentlyPlaying === episode.id ? (
                                <>
                                  <Pause className="h-4 w-4 mr-2" />
                                  Pause
                                </>
                              ) : (
                                <>
                                  <Play className="h-4 w-4 mr-2" />
                                  Play
                                </>
                              )}
                            </Button>
                            <Button variant="outline" size="sm">
                              <Download className="h-4 w-4 mr-2" />
                              Download
                            </Button>
                          </div>
                        </div>

                        {/* Audio Player (when playing) */}
                        {currentlyPlaying === episode.id && (
                          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <Volume2 className="h-5 w-5 text-green-600" />
                              <div className="flex-1">
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div className="bg-green-600 h-2 rounded-full w-1/3"></div>
                                </div>
                              </div>
                              <span className="text-sm text-muted-foreground">8:30 / {episode.duration}</span>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {filteredEpisodes.length === 0 && (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <Headphones className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No episodes found</h3>
                      <p className="text-muted-foreground">
                        {searchQuery ? "Try adjusting your search terms" : "No radio episodes available yet"}
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            {/* Blog Feraille Tab */}
            <TabsContent value="blog-feraille">
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Recycle className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">Blog Feraille</h3>
                      <p className="text-sm text-muted-foreground">Recycling and reuse of golf maintenance materials</p>
                    </div>
                  </div>

                  <Dialog open={isFerailleDialogOpen} onOpenChange={setIsFerailleDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-green-600 hover:bg-green-700">
                        <Plus className="h-4 w-4 mr-2" />
                        New Post
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[600px]">
                      <DialogHeader>
                        <DialogTitle>Create New Blog Post</DialogTitle>
                        <DialogDescription>
                          Share insights about recycling and reusing golf course materials
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
                        <div className="space-y-2">
                          <Label htmlFor="feraille-title">Title *</Label>
                          <Input
                            id="feraille-title"
                            value={newFeraillePost.title}
                            onChange={(e) => setNewFeraillePost({ ...newFeraillePost, title: e.target.value })}
                            placeholder="Enter post title"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="feraille-summary">Summary *</Label>
                          <Textarea
                            id="feraille-summary"
                            value={newFeraillePost.summary}
                            onChange={(e) => setNewFeraillePost({ ...newFeraillePost, summary: e.target.value })}
                            placeholder="Brief summary of the post"
                            rows={2}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="feraille-content">Content</Label>
                          <Textarea
                            id="feraille-content"
                            value={newFeraillePost.content}
                            onChange={(e) => setNewFeraillePost({ ...newFeraillePost, content: e.target.value })}
                            placeholder="Full article content (supports Markdown)"
                            rows={6}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="feraille-tags">Tags</Label>
                          <Input
                            id="feraille-tags"
                            value={newFeraillePost.tags}
                            onChange={(e) => setNewFeraillePost({ ...newFeraillePost, tags: e.target.value })}
                            placeholder="recyclage, matériel, equipment (comma separated)"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="feraille-thumbnail">Thumbnail Image</Label>
                          <Input
                            id="feraille-thumbnail"
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              setNewFeraillePost({ ...newFeraillePost, thumbnail: e.target.files?.[0] || null })
                            }
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsFerailleDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={handleAddFeraillePost} className="bg-green-600 hover:bg-green-700">
                          Publish Post
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>

                {/* Posts Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {filteredFeraillePosts.map((post) => (
                    <Card key={post.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                      <div className="aspect-video relative overflow-hidden">
                        <img
                          src={post.thumbnail || "/placeholder.svg"}
                          alt={post.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {post.views}
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <div className="space-y-3">
                          <h4 className="font-semibold text-lg line-clamp-2 hover:text-green-600 cursor-pointer">
                            {post.title}
                          </h4>

                          <p className="text-muted-foreground text-sm line-clamp-3">{post.summary}</p>

                          <div className="flex flex-wrap gap-2">
                            {post.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center justify-between pt-3 border-t">
                            <div className="flex items-center gap-2">
                              <Avatar className="h-6 w-6">
                                <AvatarImage src="/placeholder.svg?height=24&width=24" />
                                <AvatarFallback className="text-xs">
                                  {post.author
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div className="text-sm">
                                <p className="font-medium">{post.author}</p>
                                <p className="text-muted-foreground text-xs">
                                  {new Date(post.date).toLocaleDateString()}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <Button size="sm" variant="outline">
                                Read More
                              </Button>
                              <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                                <Edit className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {filteredFeraillePosts.length === 0 && (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <Recycle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No posts found</h3>
                      <p className="text-muted-foreground">
                        {searchQuery ? "Try adjusting your search terms" : "No blog posts available yet"}
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            {/* Blog Irrigation Tab */}
            <TabsContent value="blog-irrigation">
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Droplets className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">Blog Pièces Irrigation</h3>
                      <p className="text-sm text-muted-foreground">
                        Articles and tips on irrigation components and systems
                      </p>
                    </div>
                  </div>

                  <Dialog open={isIrrigationDialogOpen} onOpenChange={setIsIrrigationDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-green-600 hover:bg-green-700">
                        <Plus className="h-4 w-4 mr-2" />
                        New Article
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[700px]">
                      <DialogHeader>
                        <DialogTitle>Create New Irrigation Article</DialogTitle>
                        <DialogDescription>
                          Share knowledge about irrigation components, maintenance, and technology
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="irrigation-title">Title *</Label>
                            <Input
                              id="irrigation-title"
                              value={newIrrigationPost.title}
                              onChange={(e) => setNewIrrigationPost({ ...newIrrigationPost, title: e.target.value })}
                              placeholder="Enter article title"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="irrigation-category">Category *</Label>
                            <Select
                              value={newIrrigationPost.category}
                              onValueChange={(value: IrrigationPost["category"]) =>
                                setNewIrrigationPost({ ...newIrrigationPost, category: value })
                              }
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="maintenance">Maintenance</SelectItem>
                                <SelectItem value="new-tech">New Technology</SelectItem>
                                <SelectItem value="troubleshooting">Troubleshooting</SelectItem>
                                <SelectItem value="installation">Installation</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="irrigation-summary">Summary *</Label>
                          <Textarea
                            id="irrigation-summary"
                            value={newIrrigationPost.summary}
                            onChange={(e) => setNewIrrigationPost({ ...newIrrigationPost, summary: e.target.value })}
                            placeholder="Brief summary of the article"
                            rows={2}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="irrigation-content">Content</Label>
                          <Textarea
                            id="irrigation-content"
                            value={newIrrigationPost.content}
                            onChange={(e) => setNewIrrigationPost({ ...newIrrigationPost, content: e.target.value })}
                            placeholder="Full article content (supports Markdown)"
                            rows={6}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="irrigation-tags">Tags</Label>
                          <Input
                            id="irrigation-tags"
                            value={newIrrigationPost.tags}
                            onChange={(e) => setNewIrrigationPost({ ...newIrrigationPost, tags: e.target.value })}
                            placeholder="sensors, valves, maintenance (comma separated)"
                          />
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="irrigation-thumbnail">Thumbnail</Label>
                            <Input
                              id="irrigation-thumbnail"
                              type="file"
                              accept="image/*"
                              onChange={(e) =>
                                setNewIrrigationPost({ ...newIrrigationPost, thumbnail: e.target.files?.[0] || null })
                              }
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="irrigation-video">Video</Label>
                            <Input
                              id="irrigation-video"
                              type="file"
                              accept="video/*"
                              onChange={(e) =>
                                setNewIrrigationPost({ ...newIrrigationPost, videoFile: e.target.files?.[0] || null })
                              }
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="irrigation-pdf">PDF Guide</Label>
                            <Input
                              id="irrigation-pdf"
                              type="file"
                              accept=".pdf"
                              onChange={(e) =>
                                setNewIrrigationPost({ ...newIrrigationPost, pdfFile: e.target.files?.[0] || null })
                              }
                            />
                          </div>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsIrrigationDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={handleAddIrrigationPost} className="bg-green-600 hover:bg-green-700">
                          Publish Article
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>

                {/* Filter Bar */}
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Filter className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Filter by category:</span>
                      </div>
                      <Select value={filterCategory} onValueChange={setFilterCategory}>
                        <SelectTrigger className="w-48">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Categories</SelectItem>
                          <SelectItem value="maintenance">Maintenance</SelectItem>
                          <SelectItem value="new-tech">New Technology</SelectItem>
                          <SelectItem value="troubleshooting">Troubleshooting</SelectItem>
                          <SelectItem value="installation">Installation</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                {/* Articles Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {filteredIrrigationPosts.map((post) => (
                    <Card key={post.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                      <div className="aspect-video relative overflow-hidden">
                        <img
                          src={post.thumbnail || "/placeholder.svg"}
                          alt={post.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-2 left-2">
                          <Badge className={getCategoryColor(post.category)}>{post.category.replace("-", " ")}</Badge>
                        </div>
                        <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {post.views}
                        </div>
                        <div className="absolute bottom-2 right-2 flex gap-1">
                          {post.hasVideo && (
                            <div className="bg-black/50 text-white p-1 rounded">
                              <Video className="h-3 w-3" />
                            </div>
                          )}
                          {post.hasPDF && (
                            <div className="bg-black/50 text-white p-1 rounded">
                              <FileText className="h-3 w-3" />
                            </div>
                          )}
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <div className="space-y-3">
                          <h4 className="font-semibold text-lg line-clamp-2 hover:text-green-600 cursor-pointer">
                            {post.title}
                          </h4>

                          <p className="text-muted-foreground text-sm line-clamp-3">{post.summary}</p>

                          <div className="flex flex-wrap gap-2">
                            {post.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center justify-between pt-3 border-t">
                            <div className="flex items-center gap-2">
                              <Avatar className="h-6 w-6">
                                <AvatarImage src="/placeholder.svg?height=24&width=24" />
                                <AvatarFallback className="text-xs">
                                  {post.author
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div className="text-sm">
                                <p className="font-medium">{post.author}</p>
                                <p className="text-muted-foreground text-xs">
                                  {new Date(post.date).toLocaleDateString()}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <Button size="sm" variant="outline">
                                Read More
                              </Button>
                              <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                                <Edit className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {filteredIrrigationPosts.length === 0 && (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <Droplets className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No articles found</h3>
                      <p className="text-muted-foreground">
                        {searchQuery || filterCategory !== "all"
                          ? "Try adjusting your search or filter criteria"
                          : "No irrigation articles available yet"}
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Popular Posts Widget */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                Popular Posts
              </CardTitle>
              <CardDescription>Most viewed content this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {popularPosts.map((post, index) => (
                  <div
                    key={post.id}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-semibold text-sm">
                      {index + 1}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm line-clamp-2 mb-2">{post.title}</h4>

                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary" className={`text-xs ${getTypeColor(post.type)}`}>
                          <span className="flex items-center gap-1">
                            {getTypeIcon(post.type)}
                            {post.type}
                          </span>
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {post.views}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(post.date).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Newsletter Signup */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-green-600" />
                Newsletter
              </CardTitle>
              <CardDescription>Get weekly updates on greenkeeping tips and course management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Input placeholder="Enter your email" type="email" />
                <Button className="w-full bg-green-600 hover:bg-green-700">Subscribe</Button>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">Abderrazzaq jalil</span> commented on
                      <span className="font-medium"> "Irrigation Efficiency Tips"</span>
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <Calendar className="h-3 w-3" />2 hours ago
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" />
                    <AvatarFallback>SM</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">Nawfal Badou</span> published
                      <span className="font-medium"> "Recycling Golf Equipment"</span>
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <Calendar className="h-3 w-3" />1 day ago
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
