"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, TooltipProps, LineChart, Line, PieChart, Pie, Cell } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import ProtectedRoute from "@/components/ProtectedRoute";

import {
  Search,
  Plus,
  Sun,  
  AlertTriangle,
  LogOut,
  BarChart3,
  Users,
  Building,
  TrendingUp,
  UserCheck,
  DollarSign,
  Package,
  FileText,
  GraduationCap,
  Home,
  Facebook,
  Linkedin,
  Zap,
  Droplets,
  Calendar,
  List,
  Mail,
  Phone,
  Clock,
  Award,
  Settings,
  Bell,
  CheckCircle,
  Wrench,
  Sparkles,
} from "lucide-react"
import { format, getWeek, getYear, parseISO } from "date-fns"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@radix-ui/react-tabs"
import { ScrollArea } from "@radix-ui/react-scroll-area"
import { DialogHeader } from "@/components/ui/dialog"
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from "@radix-ui/react-dialog"

interface CustomTooltipProps extends TooltipProps<number, string> {
  active?: boolean;
  payload?: Array<{
    value: number;
    dataKey: string;
    payload: {
      income: number;
      month: string;
    };
  }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white shadow-lg p-3 rounded-md text-sm">
        <p className="text-gray-700 font-semibold">{label} 2029</p>
        <p className="text-gray-900">Income <span className="font-bold">DH{payload[0].payload.income.toLocaleString()}</span></p>
      </div>
    )
  }
  return null
}

interface DailyData {
  date: string;
  income: number;
  expense: number;
}

interface GroupedData {
  [key: string]: {
    income: number;
    expense: number;
  }
}

interface GroupedResult {
  label: string;
  income: number;
  expense: number;
}

function groupBy(data: DailyData[], keyFormatter: (date: Date) => string): GroupedResult[] {
  const result: GroupedData = {}

  data.forEach(entry => {
    const date = parseISO(entry.date)
    const key = keyFormatter(date)

    if (!result[key]) {
      result[key] = { income: 0, expense: 0 }
    }

    result[key].income += entry.income
    result[key].expense += entry.expense
  })

  return Object.entries(result).map(([label, values]) => ({
    label,
    income: values.income,
    expense: values.expense
  }))
}

interface WeatherCurrent {
  temperature_2m: number;
  apparent_temperature: number;
  humidity_2m: number;
  dew_point_2m: number;
  wind_speed_10m: number;
  sunrise: string;
  sunset: string;
}

interface WeatherForecast {
  date: string;
  max: number;
  min: number;
  icon: number;
}

interface WeatherHourly {
  time: string;
  wind: number;
}

interface WeatherState {
  temp: number | null;
  feelsLike: number | null;
  humidity: number | null;
  wind: number | null;
  dewPoint: number | null;
  sunrise: string;
  sunset: string;
}

interface ForecastDay {
  date: string;
  max: number;
  min: number;
  icon: number;
}

interface HourlyData {
  time: string;
  wind: number;
  date: string;
}
const machineStatusData = [
  { name: "Working", value: 75, color: "#10b981" },
  { name: "Maintenance", value: 15, color: "#f59e0b" },
  { name: "Idle", value: 10, color: "#6b7280" },
]
const staffStatusData = [
  { name: "Active", value: 85, color: "#10b981" },
  { name: "On Leave", value: 10, color: "#f59e0b" },
  { name: "Off-Shift", value: 5, color: "#6b7280" },
]

export default function DashboardPage() {
  // Move all hooks to the top
  const [activeTab, setActiveTab] = useState("Projects")
  const [activeNavItem, setActiveNavItem] = useState("Dashboard")
  const [irrigationRange, setIrrigationRange] = useState<"weekly" | "monthly" | "yearly">("monthly")
  const [cashflowRange, setCashflowRange] = useState<"weekly" | "monthly" | "yearly">("monthly")
  const [incomeRange, setIncomeRange] = useState<"weekly" | "monthly" | "yearly">("monthly")
  const [carbonRange, setCarbonRange] = useState<"weekly" | "monthly" | "yearly">("monthly")
  const [statusView, setStatusView] = useState("staff")
  const [statusPeriod, setStatusPeriod] = useState("today")
  const [selectedMeetingType, setSelectedMeetingType] = useState("")
  const cityOptions = [
    { name: "Rabat", lat: 34.020882, lon: -6.841650 },
    { name: "New York", lat: 40.7128, lon: -74.0060 },
    { name: "London", lat: 51.5074, lon: -0.1278 },
    { name: "Tokyo", lat: 35.6895, lon: 139.6917 },
    { name: "Paris", lat: 48.8566, lon: 2.3522 },
    { name: "Dubai", lat: 25.2048, lon: 55.2708 }
  ]
  const [selectedCity, setSelectedCity] = useState(cityOptions[0])
  const [weather, setWeather] = useState({
    temp: null,
    feelsLike: null,
    humidity: null,
    wind: null,
    dewPoint: null,
    sunrise: "",
    sunset: "",
  })
  const [hourly, setHourly] = useState([])
  const [forecast, setForecast] = useState<ForecastDay[]>([])
  const [selectedDay, setSelectedDay] = useState<ForecastDay | null>(null)
  const [allHourlyData, setAllHourlyData] = useState<HourlyData[]>([])
  const [energyPeriod, setEnergyPeriod] = useState("weekly")
  const [irrigationPeriod, setIrrigationPeriod] = useState("weekly")
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [aiQuery, setAiQuery] = useState("")

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const { lat, lon } = selectedCity;
  
        // ⚠️ Call your Express backend instead of Open-Meteo directly
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,dew_point_2m,wind_speed_10m,is_day&hourly=temperature_2m,wind_speed_10m,relative_humidity_2m&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode,sunrise,sunset&temperature_unit=celsius&wind_speed_unit=kmh&timezone=auto`;
  
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  
        const data = await res.json();
  
        const nowHour = new Date().toISOString().slice(0, 13);
        const humidityIndex = data.hourly.time.findIndex((t: string) =>
          t.startsWith(nowHour)
        );
  
        const dailySunrise = data.daily.sunrise?.[0];
        const dailySunset = data.daily.sunset?.[0];
  
        setWeather({
          temp: data.current.temperature_2m,
          feelsLike: data.current.apparent_temperature,
          dewPoint: data.current.dew_point_2m,
          wind: data.current.wind_speed_10m,
          humidity: data.hourly.relative_humidity_2m[humidityIndex],
          sunrise: dailySunrise
            ? new Date(dailySunrise).toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
              })
            : "N/A",
          sunset: dailySunset
            ? new Date(dailySunset).toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
              })
            : "N/A",
        });
  
        const hourlyData = data.hourly.time.map(
          (time: string, index: number) => ({
            time: new Date(time).toLocaleTimeString([], {
              hour: "numeric",
              hour12: true,
            }),
            wind: data.hourly.wind_speed_10m[index],
            date: time.split("T")[0],
          })
        );
        setAllHourlyData(hourlyData);
        setHourly(hourlyData.filter((_: any, i: number) => i % 12 === 0));
  
        const forecastData = data.daily.time.map(
          (time: string, index: number) => ({
            date: time,
            max: data.daily.temperature_2m_max[index],
            min: data.daily.temperature_2m_min[index],
            icon: data.daily.weathercode[index],
          })
        );
        setForecast(forecastData);
      } catch (error) {
        console.error("Error fetching weather:", error);
      }
    };
  
    fetchWeather();
  }, [selectedCity]);
  

  const totalBalance = 562000

  const getData1 = () => {
    switch (irrigationRange) {
      case "weekly":
        return groupBy(dailyData, (date) => `W${getWeek(date)}`)
      case "monthly":
        return groupBy(dailyData, (date) => format(date, "MMM"))
      case "yearly":
        return groupBy(dailyData, (date) => `${getYear(date)}`)
      default:
        return []
    }
  }

  const getData2 = () => {
    switch (cashflowRange) {
      case "weekly":
        return groupBy(dailyData, (date) => `W${getWeek(date)}`)
      case "monthly":
        return groupBy(dailyData, (date) => format(date, "MMM"))
      case "yearly":
        return groupBy(dailyData, (date) => `${getYear(date)}`)
      default:
        return []
    }
  }

  const getData3 = () => {
    switch (incomeRange) {
      case "weekly":
        return groupBy(dailyData, (date) => `WDH{getWeek(date)}`)
      case "monthly":
        return groupBy(dailyData, (date) => format(date, "MMM"))
      case "yearly":
        return groupBy(dailyData, (date) => `DH{getYear(date)}`)
      default:
        return []
    }
  }

  const cashflowData = [
    { month: "Jan", income: 6000, expense: 4000 },
    { month: "Feb", income: 5500, expense: 4200 },
    { month: "Mar", income: 7000, expense: 3800 },
    { month: "Apr", income: 6200, expense: 4500 },
    { month: "May", income: 8000, expense: 4000 },
    { month: "Jun", income: 7500, expense: 4800 },
    { month: "Jul", income: 9000, expense: 5000 },
    { month: "Aug", income: 8500, expense: 4700 },
    { month: "Sep", income: 7800, expense: 4300 },
    { month: "Oct", income: 6800, expense: 4100 },
    { month: "Nov", income: 7200, expense: 4600 },
    { month: "Dec", income: 8200, expense: 4900 },
  ]
  const dailyData = [
    { date: "2025-01-01", income: 200, expense: 120 },
    { date: "2025-01-02", income: 220, expense: 130 },
    { date: "2025-01-15", income: 250, expense: 100 },
    { date: "2025-02-01", income: 300, expense: 150 },
    { date: "2025-02-20", income: 320, expense: 180 },
    { date: "2025-03-05", income: 310, expense: 200 },
    { date: "2025-06-01", income: 500, expense: 300 },
    { date: "2025-06-02", income: 550, expense: 350 },
    { date: "2025-06-07", income: 600, expense: 370 },
    { date: "2025-06-15", income: 620, expense: 390 },
    { date: "2025-07-01", income: 700, expense: 400 },
    { date: "2025-07-20", income: 750, expense: 420 },
    { date: "2025-08-01", income: 800, expense: 430 },
    { date: "2025-09-01", income: 850, expense: 440 },
    { date: "2025-10-01", income: 900, expense: 450 },
    { date: "2025-11-01", income: 950, expense: 470 },
    { date: "2025-12-01", income: 1000, expense: 480 },
  ]
  const staffData = [
    { name: "Staff on duty", value: 3, color: "#003f2e" },
    { name: "Staff on event", value: 2, color: "#b4f7b2" },
    { name: "Training", value: 15, color: "#e5e7eb" },
    { name: "Maintenance", value: 15, color: "#d1d5db" },
    { name: "Reception", value: 1, color: "#9ca3af" },
  ]
  const meetingTypes = [
    { value: "performance", label: "Performance Review" },
    { value: "benefits", label: "Benefits Discussion" },
    { value: "policy", label: "Policy Clarification" },
    { value: "grievance", label: "Grievance/Complaint" },
    { value: "career", label: "Career Development" },
    { value: "general", label: "General HR Inquiry" },
  ]

  const Coachs = [
    {
      name: "Benani",
      title: "HR Director",
      email: "benani@gmail.com",
      phone: "+212 66 66 66 66",
      specialties: ["Policy", "Benefits", "Leadership"],
      available: true,
    },
    
  ]

  
  const PersonList = [
    {
      Name: "-",
      Statut: "-",
      Reason: "-",
    },
    {
      Name: "-",
      Statut: "-",
      Reason: "-",
    },
    {
      Name: "-",
      Statut: "-",
      Reason: "-",
    },
    {
      Name: "-",
      Statut: "-",
      Reason: "-",
    },
    {
      Name: "-",
      Statut: "-",
      Reason: "-",
    },
    {
      Name: "-",
      Statut: "-",
      Reason: "-",
    },
    {
      Name: "-",
      Statut: "-",
      Reason: "-",
    },
  ]
  
  const totalStaff = staffData.reduce((acc, curr) => acc + curr.value, 0)

  const machineData = [
    { name: "electric", value: 8, color: "#003f2e" },
    { name: "Maintenance", value: 3, color: "#f59e0b" },
    { name: "Cleaning", value: 2, color: "#3b82f6" },
    { name: "Repair", value: 1, color: "#ef4444" },
  ]

  const totalMachines = machineData.reduce((acc, curr) => acc + curr.value, 0)

  // Add irrigation data
  const irrigationData = {
    weekly: [
      { month: "Mon", income: 1200, expense: 800 },
      { month: "Tue", income: 1500, expense: 900 },
      { month: "Wed", income: 1800, expense: 1000 },
      { month: "Thu", income: 1600, expense: 950 },
      { month: "Fri", income: 2000, expense: 1100 },
      { month: "Sat", income: 1700, expense: 1050 },
      { month: "Sun", income: 1900, expense: 1150 },
    ],
    monthly: [
      { month: "Jan", income: 6000, expense: 4000 },
      { month: "Feb", income: 5500, expense: 4200 },
      { month: "Mar", income: 7000, expense: 3800 },
      { month: "Apr", income: 6200, expense: 4500 },
      { month: "May", income: 8000, expense: 4000 },
      { month: "Jun", income: 7500, expense: 4800 },
    ],
    yearly: [
      { month: "2020", income: 65000, expense: 45000 },
      { month: "2021", income: 72000, expense: 48000 },
      { month: "2022", income: 80000, expense: 52000 },
      { month: "2023", income: 85000, expense: 55000 },
      { month: "2024", income: 90000, expense: 58000 },
    ]
    
  }

  // Add energy data for weekly, monthly, yearly
  const energyData = {
    weekly: [
      { month: "Mon", electric: 1, gas: 0.5, essence: 0.2 },
      { month: "Tue", electric: 1.2, gas: 0.6, essence: 0.3 },
      { month: "Wed", electric: 1.1, gas: 0.7, essence: 0.2 },
      { month: "Thu", electric: 1.3, gas: 0.5, essence: 0.4 },
      { month: "Fri", electric: 1.5, gas: 0.8, essence: 0.5 },
      { month: "Sat", electric: 1.4, gas: 0.7, essence: 0.3 },
      { month: "Sun", electric: 1.2, gas: 0.6, essence: 0.2 },
    ],
    monthly: [
      { month: "Jan", electric: 6, gas: 2, essence: 1 },
      { month: "Feb", electric: 7, gas: 2, essence: 2 },
      { month: "Mar", electric: 8, gas: 3, essence: 2 },
      { month: "Apr", electric: 7, gas: 3, essence: 2 },
      { month: "May", electric: 8, gas: 3, essence: 2 },
      { month: "Jun", electric: 8, gas: 3, essence: 2 },
    ],
    yearly: [
      { month: "2020", electric: 60, gas: 20, essence: 10 },
      { month: "2021", electric: 70, gas: 22, essence: 12 },
      { month: "2022", electric: 80, gas: 25, essence: 15 },
      { month: "2023", electric: 85, gas: 28, essence: 18 },
      { month: "2024", electric: 90, gas: 30, essence: 20 },
    ],
  }

  const todaysTasks = [
    { id: 1, task: "Morning course inspection", type: "inspection", status: "done", time: "06:00" },
    { id: 2, task: "Irrigation system check", type: "maintenance", status: "pending", time: "08:00" },
   { id: 4, task: "Equipment maintenance", type: "maintenance", status: "late", time: "14:00" },
    { id: 5, task: "Evening course preparation", type: "preparation", status: "pending", time: "16:00" },
  ]

  const machines = [
    { id: 1, name: "Mower Alpha-1", type: "Mower", status: "electric", nextUse: "Tomorrow 06:00" },
    { id: 2, name: "Irrigation Controller", type: "Irrigation", status: "in-use", nextUse: "Active" },
    { id: 4, name: "Sprinkler System A", type: "Sprinkler", status: "electric", nextUse: "Tonight 22:00" },
    { id: 5, name: "Cart Fleet Manager", type: "Transport", status: "electric", nextUse: "Available" },
  ]

  const recentAlerts = [
    {
      id: 1,
      type: "warning",
      message: "Low water pressure detected in Zone C",
      time: "5 min ago",
      priority: "high",
    },
    {
      id: 2,
      type: "info",
      message: "Scheduled maintenance completed for Mower Alpha-3",
      time: "1 hour ago",
      priority: "low",
    },
    {
      id: 3,
      type: "error",
      message: "Staff check-in missed: John Smith",
      time: "2 hours ago",
      priority: "medium",
    },
   
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "done":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "late":
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getMachineStatusBadge = (status: string) => {
    switch (status) {
      case "electric":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">electric</Badge>
      case "maintenance":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">Maintenance Needed</Badge>
      case "in-use":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">In Use</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "error":
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      default:
        return <Bell className="h-4 w-4 text-blue-500" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-l-red-500 bg-red-50"
      case "medium":
        return "border-l-yellow-500 bg-yellow-50"
      case "low":
        return "border-l-green-500 bg-green-50"
      default:
        return "border-l-gray-500 bg-gray-50"
    }
  }

  if (weather.temp === null) return <div>Loading weather...</div>

  const getDetailedWeather = (day: ForecastDay) => {
    const date = new Date(day.date)
    return {
      day: date.toLocaleDateString([], { weekday: 'long' }),
      date: date.toLocaleDateString([], { month: 'long', day: 'numeric' }),
      max: day.max,
      min: day.min,
      icon: day.icon,
      description: getWeatherDescription(day.icon)
    }
  }

  function getWeatherDescription(code: number): string {
    const descriptions: Record<number, string> = {
      0: "Clear sky",
      1: "Mainly clear",
      2: "Partly cloudy",
      3: "Overcast",
      45: "Foggy",
      48: "Depositing rime fog",
      51: "Light drizzle",
      53: "Moderate drizzle",
      55: "Dense drizzle",
      61: "Slight rain",
      63: "Moderate rain",
      65: "Heavy rain",
      71: "Slight snow",
      73: "Moderate snow",
      75: "Heavy snow",
      80: "Light rain showers",
      81: "Moderate rain showers",
      82: "Heavy rain showers"
    }
    return descriptions[code] || "Unknown"
  }

  const getHourlyDataForDay = (day: ForecastDay) => {
    return allHourlyData.filter(hour => hour.date === day.date)
  }

  return (
    <ProtectedRoute>

    <div className="px-6 py-4 flex-1 overflow-auto">
<div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
         <Award className="w-6 h-6 text-green-600"/>
        Farm operations dashboard
        </h1>
        <p className="text-gray-600 mt-1">Manage your dashboard</p>
    </div>      
    <div className="p-4 space-y-6">

        
        {/* Row 1: Quick Stats - 3 Cards */}
        <div className="grid grid-cols-1 gap-6">
          {/* Today's Operations */}
          <Card className="rounded-xl shadow-lg bg-white w-full max-w-4xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg font-semibold">Weather</CardTitle>
          <select
            value={selectedCity.name}
            onChange={(e) => {
              const city = cityOptions.find((c) => c.name === e.target.value)
              if (city) setSelectedCity(city)
            }}
            className="border border-gray-300 text-sm rounded p-1"
          >
            {cityOptions.map((city) => (
              <option key={city.name} value={city.name}>{city.name}</option>
            ))}
          </select>
        </div>
      </CardHeader>

      <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Current Weather */}
        <div>
          <div className="text-4xl font-bold text-gray-800">{weather.temp}°C</div>
          <p className="text-sm text-gray-600">Feels like {weather.feelsLike}°C</p>
          <div className="mt-4 text-sm space-y-1 text-gray-700">
            <div>Humidity: {weather.humidity}%</div>
            <div>Dew Point: {weather.dewPoint}°</div>
            <div>Wind: {weather.wind} mph</div>
            <div>Sunrise: {weather.sunrise}</div>
            <div>Sunset: {weather.sunset}</div>
          </div>
        </div>

        {/* Forecast Cards */}
        <div className="md:col-span-2 overflow-x-auto">
          <div className="flex gap-3">
            {forecast.map((day, idx) => (
              <div 
                key={idx} 
                onClick={() => setSelectedDay(day)}
                className={`min-w-[90px] p-2 border rounded text-center cursor-pointer transition-all duration-200 hover:shadow-md DH{
                  selectedDay?.date === day.date ? 'bg-green-50 border-green-200 shadow-md' : ''
                }`}
              >
                <div className="text-sm font-semibold">{new Date(day.date).toLocaleDateString([], { weekday: 'short' })}</div>
                <div className={`text-lg DH{getWeatherIcon(day.icon) === '❓' ? 'text-red-600' : ''}`}>{getWeatherIcon(day.icon)}</div>
                <div className="text-sm">{day.max}° / {day.min}°</div>
              </div>
            ))}
          </div>
          
        </div>

        {/* Wind Speed Chart */}
        <div className="md:col-span-3">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">
            Wind Speed {selectedDay ? `for ${new Date(selectedDay.date).toLocaleDateString([], { weekday: 'long' })}` : ''}
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={selectedDay ? getHourlyDataForDay(selectedDay) : hourly}>
                <XAxis dataKey="time" interval={0} angle={-45} textAnchor="end" height={60} tick={{ fontSize: 10 }} />
                <YAxis unit=" mph" />
                <Tooltip />
                <Line type="monotone" dataKey="wind" stroke="#16a34a" dot={{ r: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </CardContent>
    </Card>
        </div>

        {/* Row 2: Main Analytics - 2 Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Irrigation Diagnosis */}
          <Card className="shadow-lg bg-white rounded-xl lg:col-span-2">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl font-semibold text-gray-800 flex items-center">
                    <BarChart3 className="w-6 h-6 mr-2 text-gray-600" />
                    Irrigation Diagnosis
                  </CardTitle>
                </div>
                <div className="inline-flex rounded-md shadow-sm" role="group">
                  <button
                    onClick={() => setIrrigationRange("weekly")}
                    className={`px-3 py-1 text-xs border border-gray-200 rounded-l-md DH{
                      irrigationRange === "weekly" 
                        ? "bg-green-100 text-green-700 font-semibold border-green-200" 
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    Weekly
                  </button>
                  <button
                    onClick={() => setIrrigationRange("monthly")}
                    className={`px-3 py-1 text-xs border-t border-b border-gray-200 DH{
                      irrigationRange === "monthly" 
                        ? "bg-green-100 text-green-700 font-semibold border-green-200" 
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setIrrigationRange("yearly")}
                    className={`px-3 py-1 text-xs border border-gray-200 rounded-r-md DH{
                      irrigationRange === "yearly" 
                        ? "bg-green-100 text-green-700 font-semibold border-green-200" 
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    Yearly
                  </button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={irrigationData[irrigationRange as keyof typeof irrigationData]} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} />
                    <YAxis 
  tickFormatter={(v) => `${v / 1000}K`} 
  axisLine={false} 
  tickLine={false} 
/>                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="income" fill="#003f2e" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="expense" fill="#a4f3a2" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="flex justify-between items-center mt-4">
                <div className="flex space-x-6 text-sm text-gray-700">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-[#003f2e]" />
                    <span>Income</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-[#a4f3a2]" />
                    <span>Expense</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Status Overview */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600" />
                Status Overview
              </CardTitle>
              <CardDescription>Machines and staff status distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="machines" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="machines">Machines</TabsTrigger>
                  <TabsTrigger value="staff">Staff</TabsTrigger>
                </TabsList> 
                <TabsContent value="machines" className="mt-4">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={machineStatusData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {machineStatusData.map((entry, index) => (
                          <Cell key={`cell-DH{index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex justify-center gap-4 mt-4">
                    {machineStatusData.map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {item.name} ({item.value}%)
                        </span>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="staff" className="mt-4">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={staffStatusData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {staffStatusData.map((entry, index) => (
                          <Cell key={`cell-DH{index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex justify-center gap-4 mt-4">
                    {staffStatusData.map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {item.name} ({item.value}%)
                        </span>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Row 3: Cashflow Chart - Full Width */}
        <div className="grid grid-cols-2 gap-6">
          


          <Card className="shadow-lg bg-white rounded-xl">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl font-semibold text-gray-800 flex items-center">
                    <BarChart3 className="w-6 h-6 mr-2 text-gray-600" />
                    Energy
                  </CardTitle>
                  <p className="text-sm text-gray-500 mt-1">Electric, gas, essence</p>
                  <p className="text-3xl font-bold text-green-700 mt-1">2,450</p>
                </div>
                <div className="inline-flex rounded-md shadow-sm" role="group">
                  <button
                    onClick={() => setCarbonRange("weekly")}
                    className={`px-3 py-1 text-xs border border-gray-200 rounded-l-md DH{
                      carbonRange === "weekly" 
                        ? "bg-green-100 text-green-700 font-semibold border-green-200" 
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    Weekly
                  </button>
                  <button
                    onClick={() => setCarbonRange("monthly")}
                    className={`px-3 py-1 text-xs border-t border-b border-gray-200 DH{
                      carbonRange === "monthly" 
                        ? "bg-green-100 text-green-700 font-semibold border-green-200" 
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setCarbonRange("yearly")}
                    className={`px-3 py-1 text-xs border border-gray-200 rounded-r-md DH{
                      carbonRange === "yearly" 
                        ? "bg-green-100 text-green-700 font-semibold border-green-200" 
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    Yearly
                  </button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={energyData[carbonRange as keyof typeof energyData]} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip 
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-white p-2 rounded shadow-lg border">
                              <p className="font-medium">{label}</p>
                              {payload.map((entry, index) => (
                                <p key={index} className="text-sm" style={{ color: entry.color }}>
                                  {entry.name}: {entry.value} energies
                                </p>
                              ))}
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Line type="monotone" dataKey="electric" stroke="#003f2e" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="gas" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="essence" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="flex justify-between items-center mt-4">
                <div className="flex space-x-6 text-sm text-gray-700">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-[#003f2e]" />
                    <span>Electric</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-[#f59e0b]" />
                    <span>Gas</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-[#3b82f6]" />
                    <span>Essence</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>


          <Card className="shadow-lg bg-white rounded-xl">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl font-semibold text-gray-800 flex items-center">
                    <BarChart3 className="w-6 h-6 mr-2 text-gray-600" />
                    Credit carbon
                  </CardTitle>
                  
                </div>
                <div className="inline-flex rounded-md shadow-sm" role="group">
                  <button
                    onClick={() => setCashflowRange("weekly")}
                    className={`px-3 py-1 text-xs border border-gray-200 rounded-l-md DH{
                      cashflowRange === "weekly" 
                        ? "bg-green-100 text-green-700 font-semibold border-green-200" 
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    Weekly
                  </button>
                  <button
                    onClick={() => setCashflowRange("monthly")}
                    className={`px-3 py-1 text-xs border-t border-b border-gray-200 DH{
                      cashflowRange === "monthly" 
                        ? "bg-green-100 text-green-700 font-semibold border-green-200" 
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setCashflowRange("yearly")}
                    className={`px-3 py-1 text-xs border border-gray-200 rounded-r-md DH{
                      cashflowRange === "yearly" 
                        ? "bg-green-100 text-green-700 font-semibold border-green-200" 
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    Yearly
                  </button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={getData2()} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                    <XAxis dataKey="label" axisLine={false} tickLine={false} />
                    <YAxis 
  tickFormatter={(v) => `${v / 1000}K`} 
  axisLine={false} 
  tickLine={false} 
/>                    <Tooltip content={<CustomTooltip />} />
                    <Line type="monotone" dataKey="income" stroke="#003f2e" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="flex justify-between items-center mt-4">
                <div className="flex space-x-6 text-sm text-gray-700">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-[#003f2e]" />
                    <span>Income</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Row 4: Operations & Alerts - 3 Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Planning of the Day */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-600" />
                Today's Planning
              </CardTitle>
              <CardDescription>Scheduled tasks and activities</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-64">
                <div className="space-y-3">
                  {todaysTasks.map((task) => (
                    <div key={task.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                      {getStatusIcon(task.status)}
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{task.task}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {task.time} • {task.type}
                        </p>
                      </div>
                      <Badge
                        variant={
                          task.status === "done" ? "default" : task.status === "late" ? "destructive" : "secondary"
                        }
                      >
                        {task.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Machine Prepared */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5 text-purple-600" />
                Machines Prepared
              </CardTitle>
              <CardDescription>Equipment readiness and scheduling</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {machines.map((machine) => (
                  <div
                    key={machine.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-gray-800"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                        <Settings className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{machine.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{machine.type}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      {getMachineStatusBadge(machine.status)}
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{machine.nextUse}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Alerts */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-red-600" />
                Recent Alerts
              </CardTitle>
              <CardDescription>System notifications and alerts</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-80">
                <div className="space-y-3">
                  {recentAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`flex items-start gap-3 p-4 rounded-lg border-l-4 DH{getPriorityColor(alert.priority)}`}
                    >
                      {getAlertIcon(alert.type)}
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{alert.message}</p>
                        <div className="flex items-center justify-between mt-1">
                          <p className="text-xs text-gray-500 dark:text-gray-400">{alert.time}</p>
                          <Badge
                            variant={
                              alert.priority === "high"
                                ? "destructive"
                                : alert.priority === "medium"
                                  ? "default"
                                  : "secondary"
                            }
                          >
                            {alert.priority}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Payments Card */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center">
                <List className="w-5 h-5 mr-2 text-teal-600" />
                HR List presence
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 font-medium text-gray-600">Person</th>
                      <th className="text-left py-2 font-medium text-gray-600">Statut</th>
                      <th className="text-left py-2 font-medium text-gray-600">Reason</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PersonList.slice(0, 5).map((task, index) => (
                      <tr key={index} className="border-b">
                        <td className="py-2 font-medium">{task.Name}</td>
                        <td className="py-2 text-gray-600">{task.Statut}</td>
                        <td className="py-2 text-gray-600">{task.Reason}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
          <Card className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-primary" />
                      Performance indicator
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Yield by hectare (kg/ha):</span>
                        <span className="font-medium">-</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Culture success rate (%):</span>
                        <span className="font-medium">-</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Number of culture cycles/year:</span>
                        <span className="font-medium">-</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Culture productivity index:</span>
                        <span className="font-medium">-</span>
                      </div>
                      <div className="flex justify-between">
                        <span>My annual objectives/performance:</span>
                        <span className="font-medium">-</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Production cost per kg:</span>
                        <span className="font-medium">-</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Agricultural gross margin (%):</span>
                        <span className="font-medium">-</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Added value by season:</span>
                        <span className="font-medium">-</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-yellow-600" />
                Smart Assistant
              </CardTitle>
              <CardDescription>AI-powered insights and recommendations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-emerald-900 dark:to-blue-900 p-4 rounded-lg">
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                  Get instant insights, analyze data, and receive recommendations for optimal course management.
                </p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Ask AI Assistant
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-yellow-600" />
                        Smart Assistant
                      </DialogTitle>
                      <DialogDescription>
                        Ask me anything you want.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <Input
                        placeholder="Ask me anything..."
                        value={aiQuery}
                        onChange={(e) => setAiQuery(e.target.value)}
                      />
                      <div className="flex gap-2">
                        <Button className="flex-1">Send</Button>
                        <Button variant="outline" onClick={() => setAiQuery("")}>
                          Clear
                        </Button>
                      </div>
                      <div className="text-xs text-gray-500 space-y-1">
                        <p>• "Analyze energy consumption trends"</p>
                        <p>• "What zones need irrigation attention?"</p>
                        <p>• "Generate weekly maintenance report"</p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>

        </div>
        <div className="grid grid-cols-1 gap-6">

                </div>
      </div>
    </div>
        </ProtectedRoute>

  )
}
function getWeatherIcon(code: number): string {
  const map: Record<number, string> = {
    0: "☀️",
    1: "🌤️",
    2: "⛅",
    3: "☁️",
    45: "🌫️",
    48: "🌫️",
    51: "🌦️",
    53: "🌧️",
    55: "🌧️",
    61: "🌧️",
    63: "🌧️",
    65: "🌧️",
    71: "🌨️",
    73: "🌨️",
    75: "❄️",
    80: "🌦️",
    81: "🌧️",
    82: "🌧️",
    
  }
  return map[code] || "❓"
  
}

