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
} from "lucide-react"
import { format, getWeek, getYear, parseISO } from "date-fns"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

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
        <p className="text-gray-900">Income <span className="font-bold">${payload[0].payload.income.toLocaleString()}</span></p>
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

export default function DashboardPage() {
  const totalBalance = 562000
  const [activeTab, setActiveTab] = useState("Projects")
  const [activeNavItem, setActiveNavItem] = useState("Dashboard")
  const [irrigationRange, setIrrigationRange] = useState<"weekly" | "monthly" | "yearly">("monthly")
  const [cashflowRange, setCashflowRange] = useState<"weekly" | "monthly" | "yearly">("monthly")
  const [incomeRange, setIncomeRange] = useState<"weekly" | "monthly" | "yearly">("monthly")
  const [carbonRange, setCarbonRange] = useState<"weekly" | "monthly" | "yearly">("monthly")
  const [statusView, setStatusView] = useState("staff")
  const [statusPeriod, setStatusPeriod] = useState("today")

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
        return groupBy(dailyData, (date) => `W${getWeek(date)}`)
      case "monthly":
        return groupBy(dailyData, (date) => format(date, "MMM"))
      case "yearly":
        return groupBy(dailyData, (date) => `${getYear(date)}`)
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

  const todaysTasks = [
    {
      task: "T ambicente",
      team: "-",
      date: "-",
      time: "-",
      location: "-",
      note: "-",
      status: "-",
    },
    {
      task: "T soil",
      team: "-",
      date: "-",
      time: "-",
      location: "-",
      note: "-",
      status: "-",
    },
    {
      task: "H relative",
      team: "-",
      date: "-",
      time: "-",
      location: "-",
      note: "-",
      status: "-",
    },
    {
      task: "H Soil",
      team: "-",
      date: "-",
      time: "-",
      location: "-",
      note: "-",
      status: "-",
    },
    {
      task: "Ev transpiation",
      team: "-",
      date: "-",
      time: "-",
      location: "-",
      note: "-",
      status: "-",
    },
    {
      task: "Precipitions",
      team: "-",
      date: "-",
      time: "-",
      location: "-",
      note: "-",
      status: "-",
    },
    {
      task: "EC",
      team: "-",
      date: "-",
      time: "-",
      location: "-",
      note: "-",
      status: "-",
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
    { name: "Ready", value: 8, color: "#003f2e" },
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
  const cityOptions = [
    { name: "Rabat", lat: 34.020882, lon: -6.841650 },
  { name: "New York", lat: 40.7128, lon: -74.0060 },
  { name: "London", lat: 51.5074, lon: -0.1278 },
  { name: "Tokyo", lat: 35.6895, lon: 139.6917 },
  { name: "Paris", lat: 48.8566, lon: 2.3522 },
  { name: "Dubai", lat: 25.2048, lon: 55.2708 }
]
  const [selectedMeetingType, setSelectedMeetingType] = useState("")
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

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const { lat, lon } = selectedCity
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,dew_point_2m,wind_speed_10m,is_day&hourly=temperature_2m,wind_speed_10m,relative_humidity_2m&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode,sunrise,sunset&temperature_unit=celsius&wind_speed_unit=kmh&timezone=auto`

        const res = await fetch(url)
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)

        const data = await res.json()

        const nowHour = new Date().toISOString().slice(0, 13)
        const humidityIndex = data.hourly.time.findIndex((t: string) => t.startsWith(nowHour))

        const dailySunrise = data.daily.sunrise?.[0]
        const dailySunset = data.daily.sunset?.[0]

        setWeather({
          temp: data.current.temperature_2m,
          feelsLike: data.current.apparent_temperature,
          dewPoint: data.current.dew_point_2m,
          wind: data.current.wind_speed_10m,
          humidity: data.hourly.relative_humidity_2m[humidityIndex],
          sunrise: dailySunrise ? new Date(dailySunrise).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : "N/A",
          sunset: dailySunset ? new Date(dailySunset).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : "N/A",
        })

        const hourlyData = data.hourly.time.map((time: string, index: number) => ({
          time: new Date(time).toLocaleTimeString([], { hour: 'numeric', hour12: true }),
          wind: data.hourly.wind_speed_10m[index],
          date: time.split('T')[0]
        }))
        setAllHourlyData(hourlyData)
        setHourly(hourlyData.filter((_: HourlyData, i: number) => i % 12 === 0))

        const forecastData: ForecastDay[] = data.daily.time.map((time: string, index: number) => ({
          date: time,
          max: data.daily.temperature_2m_max[index],
          min: data.daily.temperature_2m_min[index],
          icon: data.daily.weathercode[index],
        }))
        setForecast(forecastData)
      } catch (error) {
        console.error("Error fetching weather:", error)
      }
    }

    fetchWeather()
  }, [selectedCity])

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
    <div className="flex-1 overflow-auto">
      <h3 className="px-8 py-2 font-bold text-3xl">Dashboard</h3>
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
                className={`min-w-[90px] p-2 border rounded text-center cursor-pointer transition-all duration-200 hover:shadow-md ${
                  selectedDay?.date === day.date ? 'bg-green-50 border-green-200 shadow-md' : ''
                }`}
              >
                <div className="text-sm font-semibold">{new Date(day.date).toLocaleDateString([], { weekday: 'short' })}</div>
                <div className={`text-lg ${getWeatherIcon(day.icon) === '❓' ? 'text-red-600' : ''}`}>{getWeatherIcon(day.icon)}</div>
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
                    className={`px-3 py-1 text-xs border border-gray-200 rounded-l-md ${
                      irrigationRange === "weekly" 
                        ? "bg-green-100 text-green-700 font-semibold border-green-200" 
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    Weekly
                  </button>
                  <button
                    onClick={() => setIrrigationRange("monthly")}
                    className={`px-3 py-1 text-xs border-t border-b border-gray-200 ${
                      irrigationRange === "monthly" 
                        ? "bg-green-100 text-green-700 font-semibold border-green-200" 
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setIrrigationRange("yearly")}
                    className={`px-3 py-1 text-xs border border-gray-200 rounded-r-md ${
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
                    <YAxis tickFormatter={(v) => `${v / 1000}K`} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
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
                <p className="text-xs text-gray-400">Hover bars to view details</p>
              </div>
            </CardContent>
          </Card>

          {/* Status Overview */}
          <Card className="rounded-xl shadow-lg bg-white w-full max-w-sm">
            <CardHeader className="flex justify-between items-start">
              <CardTitle className="text-lg font-semibold">Status Overview</CardTitle>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => setStatusPeriod("today")}
                  className={`text-sm font-medium ${statusPeriod === "today" ? "text-green-600" : "text-gray-500"}`}
                >
                  Today
                </button>
                <button 
                  onClick={() => setStatusPeriod("week")}
                  className={`text-sm font-medium ${statusPeriod === "week" ? "text-green-600" : "text-gray-500"}`}
                >
                  Week
                </button>
              </div>
            </CardHeader>

            <CardContent>
              <div className="flex space-x-4 border-b pb-2 mb-4 text-sm">
                <button 
                  onClick={() => setStatusView("machine")}
                  className={`${statusView === "machine" ? "text-green-700 font-semibold border-b-2 border-green-400" : "text-gray-600 hover:text-green-600"} relative`}
                >
                  Machine <span className="text-xs text-gray-400">({totalMachines})</span>
                </button>
                <button 
                  onClick={() => setStatusView("staff")}
                  className={`${statusView === "staff" ? "text-green-700 font-semibold border-b-2 border-green-400" : "text-gray-600 hover:text-green-600"} relative`}
                >
                  Staff <span className="text-xs">({totalStaff})</span>
                </button>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-44 h-44 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusView === "staff" ? staffData : machineData}
                        dataKey="value"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={2}
                        onClick={(data) => {
                          console.log("Clicked:", data)
                        }}
                      >
                        {(statusView === "staff" ? staffData : machineData).map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="bg-white p-2 rounded shadow-lg border">
                                <p className="font-medium">{payload[0].name}</p>
                                <p className="text-sm text-gray-600">{payload[0].value} {statusView === "staff" ? "staff" : "machines"}</p>
                              </div>
                            )
                          }
                          return null
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-xs text-gray-500">Total {statusView === "staff" ? "staff" : "machines"}</p>
                    <p className="text-2xl font-bold text-gray-700">
                      {statusView === "staff" ? totalStaff : totalMachines}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-2 text-sm w-full">
                  {(statusView === "staff" ? staffData : machineData).map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded bg-white border border-gray-300 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                      </div>
                      <span className="text-gray-800 font-medium w-32">{item.name}</span>
                      <span className="ml-auto font-semibold text-gray-600">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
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
                  
                </div>
                <div className="inline-flex rounded-md shadow-sm" role="group">
                  <button
                    onClick={() => setCashflowRange("weekly")}
                    className={`px-3 py-1 text-xs border border-gray-200 rounded-l-md ${
                      cashflowRange === "weekly" 
                        ? "bg-green-100 text-green-700 font-semibold border-green-200" 
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    Weekly
                  </button>
                  <button
                    onClick={() => setCashflowRange("monthly")}
                    className={`px-3 py-1 text-xs border-t border-b border-gray-200 ${
                      cashflowRange === "monthly" 
                        ? "bg-green-100 text-green-700 font-semibold border-green-200" 
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setCashflowRange("yearly")}
                    className={`px-3 py-1 text-xs border border-gray-200 rounded-r-md ${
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
                    <YAxis tickFormatter={(v) => `${v / 1000}K`} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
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
                <p className="text-xs text-gray-400">Hover points to view details</p>
              </div>
            </CardContent>
          </Card>

          

          <Card className="shadow-lg bg-white rounded-xl">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl font-semibold text-gray-800 flex items-center">
                    <BarChart3 className="w-6 h-6 mr-2 text-gray-600" />
                    Credit Carbon
                  </CardTitle>
                  <p className="text-sm text-gray-500 mt-1">Total Credits</p>
                  <p className="text-3xl font-bold text-green-700 mt-1">2,450</p>
                </div>
                <div className="inline-flex rounded-md shadow-sm" role="group">
                  <button
                    onClick={() => setCarbonRange("weekly")}
                    className={`px-3 py-1 text-xs border border-gray-200 rounded-l-md ${
                      carbonRange === "weekly" 
                        ? "bg-green-100 text-green-700 font-semibold border-green-200" 
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    Weekly
                  </button>
                  <button
                    onClick={() => setCarbonRange("monthly")}
                    className={`px-3 py-1 text-xs border-t border-b border-gray-200 ${
                      carbonRange === "monthly" 
                        ? "bg-green-100 text-green-700 font-semibold border-green-200" 
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setCarbonRange("yearly")}
                    className={`px-3 py-1 text-xs border border-gray-200 rounded-r-md ${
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
                  <LineChart data={[
                    { month: "Jan", ready: 6, maintenance: 2, cleaning: 1  },
                    { month: "Feb", ready: 7, maintenance: 2, cleaning: 2 },
                    { month: "Mar", ready: 8, maintenance: 3, cleaning: 2 },
                    { month: "Apr", ready: 7, maintenance: 3, cleaning: 2},
                    { month: "May", ready: 8, maintenance: 3, cleaning: 2},
                    { month: "Jun", ready: 8, maintenance: 3, cleaning: 2}
                  ]} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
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
                                  {entry.name}: {entry.value} credits
                                </p>
                              ))}
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Line type="monotone" dataKey="ready" stroke="#003f2e" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="maintenance" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="cleaning" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="flex justify-between items-center mt-4">
                <div className="flex space-x-6 text-sm text-gray-700">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-[#003f2e]" />
                    <span>Ready</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-[#f59e0b]" />
                    <span>Maintenance</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-[#3b82f6]" />
                    <span>Cleaning</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Row 4: Operations & Alerts - 3 Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Planning of the Day */}
          <Card className="group hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-blue-600" />
                Planning of the Day
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2 font-medium text-gray-600">Time</th>
                        <th className="text-left py-2 font-medium text-gray-600">Work</th>
                        <th className="text-left py-2 font-medium text-gray-600">Person</th>
                        <th className="text-left py-2 font-medium text-gray-600">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { time: "08:00", work: "Irrigation Check", person: "John D.", status: "Completed" },
                        { time: "09:30", work: "Soil Analysis", person: "Sarah M.", status: "In Progress" },
                        { time: "11:00", work: "Fertilizer Application", person: "Mike R.", status: "Pending" },
                        { time: "13:30", work: "Equipment Maintenance", person: "Alex K.", status: "Pending" },
                        { time: "15:00", work: "Water Quality Test", person: "Lisa P.", status: "Pending" }
                      ].map((task, index) => (
                        <tr key={index} className="border-b hover:bg-blue-50 transition-colors">
                          <td className="py-2 text-gray-600">{task.time}</td>
                          <td className="py-2 font-medium">{task.work}</td>
                          <td className="py-2 text-gray-600">{task.person}</td>
                          <td className="py-2">
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              task.status === "Completed" ? "bg-green-100 text-green-700" :
                              task.status === "In Progress" ? "bg-blue-100 text-blue-700" :
                              "bg-gray-100 text-gray-700"
                            }`}>
                              {task.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Machine Prepared */}
          <Card className="group hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border-0 shadow-lg bg-gradient-to-br from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center">
                <Package className="w-5 h-5 mr-2 text-purple-600" />
                Machine Prepared
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2 font-medium text-gray-600">Machine</th>
                        <th className="text-left py-2 font-medium text-gray-600">Type</th>
                        <th className="text-left py-2 font-medium text-gray-600">Status</th>
                        <th className="text-left py-2 font-medium text-gray-600">Last Check</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { machine: "Mower-01", type: "Riding", status: "Ready", lastCheck: "2h ago" },
                        { machine: "Sprinkler-03", type: "Irrigation", status: "Maintenance", lastCheck: "1d ago" },
                        { machine: "Tractor-02", type: "Heavy", status: "Ready", lastCheck: "4h ago" },
                        { machine: "Sprayer-01", type: "Chemical", status: "Cleaning", lastCheck: "6h ago" },
                        { machine: "Aerator-01", type: "Soil", status: "Ready", lastCheck: "1d ago" }
                      ].map((item, index) => (
                        <tr key={index} className="border-b hover:bg-purple-50 transition-colors">
                          <td className="py-2 font-medium">{item.machine}</td>
                          <td className="py-2 text-gray-600">{item.type}</td>
                          <td className="py-2">
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              item.status === "Ready" ? "bg-green-100 text-green-700" :
                              item.status === "Maintenance" ? "bg-yellow-100 text-yellow-700" :
                              "bg-blue-100 text-blue-700"
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="py-2 text-gray-600">{item.lastCheck}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Alerts Feed */}
          <Card className="group hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border-0 shadow-lg bg-gradient-to-br from-rose-50 to-rose-100 hover:from-rose-100 hover:to-rose-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2 text-rose-600" />
                Recent Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Today:</h4>
                  <div className="space-y-2">
                    <div className="flex items-start space-x-2 p-2 rounded hover:bg-rose-50 transition-all duration-300 transform hover:scale-105">
                      <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5 animate-pulse" />
                      <div className="text-xs">
                        <p className="font-medium">High Disease Risk Green 4</p>
                        <p className="text-gray-500">16:05</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-2 p-2 rounded">
                      <AlertTriangle className="w-4 h-4 text-yellow-500 mt-0.5 animate-pulse" />
                      <div className="text-xs">
                        <p className="font-medium">Low Soil Moisture Fairway 7</p>
                        <p className="text-gray-500">13:05</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-2 p-2 rounded hover:bg-rose-50 transition-all duration-300 transform hover:scale-105">
                      <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5 animate-pulse" />
                      <div className="text-xs">
                        <p className="font-medium">Equipment Breakdown Mower 2</p>
                        <p className="text-gray-500">02:05</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Yesterday:</h4>
                  <div className="space-y-2">
                    <div className="flex items-start space-x-2 p-2 rounded hover:bg-rose-50 transition-all duration-300 transform hover:scale-105">
                      <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5" />
                      <div className="text-xs">
                        <p className="font-medium">High Disease Risk Green 4</p>
                        <p className="text-gray-500">21:05</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-2 p-2 rounded hover:bg-rose-50 transition-all duration-300 transform hover:scale-105">
                      <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5" />
                      <div className="text-xs">
                        <p className="font-medium">Pump Station Malfunction</p>
                        <p className="text-gray-500">09:05</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Payments Card */}
          <Card className="group hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border-0 shadow-lg bg-gradient-to-br">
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
          <Card className="border-0 shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-primary" />
                      Performance indicator
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Esthetique:</span>
                        <span className="font-medium">-</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Durabilité:</span>
                        <span className="font-medium">-</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Jurabilité:</span>
                        <span className="font-medium">-</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Budget:</span>
                        <span className="font-medium">-</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Mes objectifs annuels/Performance:</span>
                        <span className="font-medium">-</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
          <Card className="border-0 shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      Ask the Ai
                    </CardTitle>
                    <CardDescription>Your intellegent assistant</CardDescription>
                  </CardHeader>
                  <CardContent>
                    
                  </CardContent>
                </Card>

        </div>
        <div className="grid grid-cols-1 gap-6">

        
                </div>
      </div>
    </div>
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

