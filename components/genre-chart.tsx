"use client"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart3, Download, TrendingUp, Eye } from "lucide-react"
import type { GenreData } from "@/lib/tmdb-api"

// Chart.js imports with additional plugins
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  type ChartOptions,
  type TooltipItem,
} from "chart.js"
import ChartDataLabels from "chartjs-plugin-datalabels"
import { Bar, Pie, Doughnut } from "react-chartjs-2"

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend, ChartDataLabels)

interface GenreChartProps {
  data: GenreData[]
  isLoading?: boolean
}

type ChartType = "bar" | "pie" | "doughnut"

export function GenreChart({ data, isLoading = false }: GenreChartProps) {
  const [chartType, setChartType] = useState<ChartType>("bar")
  const [showDataLabels, setShowDataLabels] = useState(true)

  const generateEnterpriseColors = (count: number) => {
    const sophisticatedColors = [
      { bg: "rgba(255, 107, 107, 0.85)", border: "rgb(255, 107, 107)", gradient: ["#ff6b6b", "#ee5a52"] },
      { bg: "rgba(74, 144, 226, 0.85)", border: "rgb(74, 144, 226)", gradient: ["#4a90e2", "#357abd"] },
      { bg: "rgba(255, 159, 67, 0.85)", border: "rgb(255, 159, 67)", gradient: ["#ff9f43", "#f39c12"] },
      { bg: "rgba(87, 204, 153, 0.85)", border: "rgb(87, 204, 153)", gradient: ["#57cc99", "#22a085"] },
      { bg: "rgba(162, 155, 254, 0.85)", border: "rgb(162, 155, 254)", gradient: ["#a29bfe", "#6c5ce7"] },
      { bg: "rgba(255, 118, 117, 0.85)", border: "rgb(255, 118, 117)", gradient: ["#ff7675", "#d63031"] },
      { bg: "rgba(85, 239, 196, 0.85)", border: "rgb(85, 239, 196)", gradient: ["#55efc4", "#00b894"] },
      { bg: "rgba(253, 203, 110, 0.85)", border: "rgb(253, 203, 110)", gradient: ["#fdcb6e", "#e17055"] },
      { bg: "rgba(116, 185, 255, 0.85)", border: "rgb(116, 185, 255)", gradient: ["#74b9ff", "#0984e3"] },
      { bg: "rgba(223, 230, 233, 0.85)", border: "rgb(223, 230, 233)", gradient: ["#dfe6e9", "#b2bec3"] },
    ]

    return Array.from({ length: count }, (_, i) => sophisticatedColors[i % sophisticatedColors.length])
  }

  const colors = generateEnterpriseColors(data.length)

  const chartData = {
    labels: data.map((item) => item.name),
    datasets: [
      {
        label: "Movies",
        data: data.map((item) => item.count),
        backgroundColor: colors.map((c) => c.bg),
        borderColor: colors.map((c) => c.border),
        borderWidth: 2,
        borderRadius: chartType === "bar" ? 12 : 0,
        borderSkipped: false,
        hoverBackgroundColor: colors.map((c) => c.bg.replace("0.85", "0.95")),
        hoverBorderColor: colors.map((c) => c.border),
        hoverBorderWidth: 3,
        shadowOffsetX: chartType === "bar" ? 2 : 0,
        shadowOffsetY: chartType === "bar" ? 2 : 0,
        shadowBlur: chartType === "bar" ? 4 : 0,
        shadowColor: "rgba(0, 0, 0, 0.1)",
      },
    ],
  }

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: "index" as const,
    },
    animation: {
      duration: 1200,
      easing: "easeInOutCubic" as const,
    },
    plugins: {
      datalabels: {
        display: showDataLabels,
        color: "#ffffff",
        font: {
          weight: "bold" as const,
          size: window.innerWidth < 768 ? 10 : 12, // Responsive font size
        },
        formatter: (value: number, context: any) => {
          const percentage = data[context.dataIndex]?.percentage
          return chartType === "bar" ? value : `${percentage}%`
        },
        anchor: chartType === "bar" ? ("end" as const) : ("center" as const),
        align: chartType === "bar" ? ("top" as const) : ("center" as const),
      },
      tooltip: {
        backgroundColor: "rgba(17, 24, 39, 0.95)",
        titleColor: "#f9fafb",
        bodyColor: "#e5e7eb",
        borderColor: "rgba(255, 255, 255, 0.1)",
        borderWidth: 1,
        cornerRadius: 16,
        padding: 20,
        displayColors: true,
        titleFont: {
          size: 14,
          weight: "bold",
        },
        bodyFont: {
          size: 13,
        },
        callbacks: {
          title: (items: TooltipItem<any>[]) => {
            return `${items[0].label} Genre`
          },
          label: (context: TooltipItem<any>) => {
            const genre = data[context.dataIndex]
            return [
              `📊 ${genre.count} movies (${genre.percentage}%)`,
              `🎬 Top Movies:`,
              ...genre.movies.slice(0, 3).map((m, i) => `${i + 1}. ${m.title} (⭐ ${m.vote_average.toFixed(1)})`),
            ]
          },
        },
      },
    },
  }

  const barOptions: ChartOptions<"bar"> = {
    ...commonOptions,
    plugins: {
      ...commonOptions.plugins,
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: "Genre Distribution Analysis",
        font: {
          size: window.innerWidth < 768 ? 16 : 20, // Responsive title size
          weight: "bold",
        },
        color: "#111827",
        padding: { top: 10, bottom: 30 },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          maxRotation: window.innerWidth < 768 ? 90 : 45, // Better mobile rotation
          font: {
            size: window.innerWidth < 768 ? 10 : 12,
            weight: "500",
          },
          color: "#6b7280",
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: "rgba(156, 163, 175, 0.1)",
          lineWidth: 1,
        },
        ticks: {
          stepSize: 1,
          font: {
            size: window.innerWidth < 768 ? 10 : 12,
          },
          color: "#6b7280",
        },
      },
    },
  }

  const pieOptions: ChartOptions<"pie" | "doughnut"> = {
    ...commonOptions,
    plugins: {
      ...commonOptions.plugins,
      legend: {
        position: window.innerWidth < 768 ? "bottom" : ("right" as const), // Mobile-responsive legend
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
          padding: window.innerWidth < 768 ? 15 : 20,
          font: {
            size: window.innerWidth < 768 ? 11 : 13,
            weight: "500",
          },
          color: "#374151",
          generateLabels: (chart) => {
            const datasets = chart.data.datasets
            if (datasets.length) {
              return (
                chart.data.labels?.map((label, i) => {
                  const genre = data[i]
                  return {
                    text:
                      window.innerWidth < 768
                        ? `${label} (${genre.percentage}%)`
                        : `${label} - ${genre.count} movies (${genre.percentage}%)`, // Responsive label text
                    fillStyle: colors[i].bg,
                    strokeStyle: colors[i].border,
                    lineWidth: 2,
                    pointStyle: "circle" as const,
                  }
                }) || []
              )
            }
            return []
          },
        },
      },
      title: {
        display: true,
        text: "Genre Distribution Overview",
        font: {
          size: window.innerWidth < 768 ? 16 : 20,
          weight: "bold",
        },
        color: "#111827",
        padding: { top: 10, bottom: 20 },
      },
    },
  }

  const exportChart = () => {
    const canvas = document.querySelector("canvas")
    if (canvas) {
      const url = canvas.toDataURL("image/png")
      const link = document.createElement("a")
      link.download = `movie-genre-distribution-${chartType}.png`
      link.href = url
      link.click()
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Card className="shadow-xl border-0">
          <CardHeader>
            <div className="h-6 bg-gradient-to-r from-gray-200 to-gray-300 rounded animate-pulse" />
            <div className="h-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded animate-pulse w-2/3" />
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl animate-pulse" />
              ))}
            </div>
          </CardContent>
        </Card>
        <div className="h-80 md:h-96 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl animate-pulse" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <Card className="shadow-2xl border-0 bg-gradient-to-br from-white via-gray-50 to-white overflow-hidden">
        <CardHeader className="pb-6 bg-gradient-to-r from-slate-50 to-gray-100">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 rounded-2xl shadow-lg">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Genre Analytics
                </CardTitle>
                <CardDescription className="text-gray-600 text-base">
                  Distribution analysis of {data.reduce((sum, genre) => sum + genre.count, 0)} trending movies
                </CardDescription>
              </div>
            </div>
            <Badge
              variant="outline"
              className="bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border-blue-200 px-4 py-2 text-sm font-semibold"
            >
              {data.length} Genres
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.slice(0, 8).map((genre, index) => (
              <div
                key={genre.name}
                className="group relative p-5 rounded-2xl border border-gray-100 bg-white hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1"
                style={{
                  background: `linear-gradient(135deg, ${colors[index].gradient[0]}15, ${colors[index].gradient[1]}10)`,
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className="w-4 h-4 rounded-full shadow-sm"
                    style={{
                      background: `linear-gradient(135deg, ${colors[index].gradient[0]}, ${colors[index].gradient[1]})`,
                    }}
                  />
                  <Badge
                    variant="secondary"
                    className="text-xs font-bold px-3 py-1 shadow-sm"
                    style={{
                      background: `linear-gradient(135deg, ${colors[index].gradient[0]}, ${colors[index].gradient[1]})`,
                      color: "white",
                    }}
                  >
                    {genre.percentage}%
                  </Badge>
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-lg">{genre.name}</h3>
                <p className="text-sm text-gray-600 font-medium">{genre.count} movies</p>
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-2xl border-0 overflow-hidden">
        <CardHeader className="pb-6 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-2xl shadow-lg">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Interactive Visualization
                </CardTitle>
                <CardDescription className="text-gray-600 text-base">
                  Explore genre distribution with multiple chart types
                </CardDescription>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Select value={chartType} onValueChange={(value: ChartType) => setChartType(value)}>
                <SelectTrigger className="w-36 h-11 bg-white shadow-sm border-gray-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bar">📊 Bar Chart</SelectItem>
                  <SelectItem value="pie">🥧 Pie Chart</SelectItem>
                  <SelectItem value="doughnut">🍩 Doughnut</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowDataLabels(!showDataLabels)}
                className="gap-2 h-11 px-4 bg-white shadow-sm border-gray-200 hover:bg-gray-50"
              >
                <Eye className="h-4 w-4" />
                <span className="hidden sm:inline">Labels</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={exportChart}
                className="gap-2 h-11 px-4 bg-white shadow-sm border-gray-200 hover:bg-gray-50"
              >
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">Export</span>
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-8">
          <div className="h-80 sm:h-96 lg:h-[500px] relative bg-gradient-to-br from-gray-50/50 to-white rounded-2xl p-4">
            {chartType === "bar" && <Bar data={chartData} options={barOptions} />}
            {chartType === "pie" && <Pie data={chartData} options={pieOptions} />}
            {chartType === "doughnut" && <Doughnut data={chartData} options={pieOptions} />}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
