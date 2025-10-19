"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts"
import { TrendingUp, Users, Clock, Target, Trophy, Activity, BarChart3, Download, RefreshCw } from "lucide-react"
import { AnimatedCard, AnimatedCounter, LoadingSpinner } from "./AnimatedComponents"

interface AnalyticsData {
  gameStats: {
    totalGames: number
    completedGames: number
    averageTime: number
    averageScore: number
    completionRate: number
  }
  userEngagement: {
    dailyActiveUsers: number
    weeklyActiveUsers: number
    monthlyActiveUsers: number
    averageSessionTime: number
    returnRate: number
  }
  puzzlePerformance: Array<{
    puzzleId: string
    puzzleName: string
    attempts: number
    successRate: number
    averageTime: number
    difficulty: string
  }>
  timeSeriesData: Array<{
    date: string
    games: number
    users: number
    completions: number
    averageScore: number
  }>
  difficultyBreakdown: Array<{
    difficulty: string
    count: number
    successRate: number
    color: string
  }>
  multiplayerStats: {
    totalRooms: number
    activeRooms: number
    averagePlayersPerRoom: number
    cooperativeGames: number
    competitiveGames: number
    speedrunGames: number
  }
}

export default function AnalyticsDashboard() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState("7d")
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    loadAnalyticsData()
  }, [timeRange])

  const loadAnalyticsData = async () => {
    setLoading(true)
    // Simulate API call with mock data
    setTimeout(() => {
      setAnalyticsData({
        gameStats: {
          totalGames: 1247,
          completedGames: 892,
          averageTime: 485,
          averageScore: 342,
          completionRate: 71.5,
        },
        userEngagement: {
          dailyActiveUsers: 156,
          weeklyActiveUsers: 423,
          monthlyActiveUsers: 1089,
          averageSessionTime: 18.5,
          returnRate: 68.2,
        },
        puzzlePerformance: [
          {
            puzzleId: "1",
            puzzleName: "Digital Lock",
            attempts: 2341,
            successRate: 78.5,
            averageTime: 125,
            difficulty: "easy",
          },
          {
            puzzleId: "2",
            puzzleName: "Ancient Riddle",
            attempts: 2156,
            successRate: 82.3,
            averageTime: 98,
            difficulty: "easy",
          },
          {
            puzzleId: "3",
            puzzleName: "Pattern Recognition",
            attempts: 1987,
            successRate: 65.4,
            averageTime: 156,
            difficulty: "medium",
          },
          {
            puzzleId: "4",
            puzzleName: "Mathematical Mystery",
            attempts: 1823,
            successRate: 59.8,
            averageTime: 189,
            difficulty: "medium",
          },
          {
            puzzleId: "5",
            puzzleName: "Logic Gate Challenge",
            attempts: 1456,
            successRate: 45.2,
            averageTime: 234,
            difficulty: "hard",
          },
          {
            puzzleId: "6",
            puzzleName: "Caesar's Secret",
            attempts: 1234,
            successRate: 41.8,
            averageTime: 267,
            difficulty: "hard",
          },
          {
            puzzleId: "7",
            puzzleName: "Visual Pattern",
            attempts: 1678,
            successRate: 72.1,
            averageTime: 89,
            difficulty: "easy",
          },
          {
            puzzleId: "8",
            puzzleName: "Fibonacci's Lock",
            attempts: 987,
            successRate: 28.4,
            averageTime: 345,
            difficulty: "expert",
          },
        ],
        timeSeriesData: [
          { date: "2024-01-01", games: 45, users: 23, completions: 32, averageScore: 285 },
          { date: "2024-01-02", games: 52, users: 28, completions: 38, averageScore: 298 },
          { date: "2024-01-03", games: 48, users: 25, completions: 35, averageScore: 312 },
          { date: "2024-01-04", games: 61, users: 34, completions: 44, averageScore: 325 },
          { date: "2024-01-05", games: 58, users: 31, completions: 41, averageScore: 318 },
          { date: "2024-01-06", games: 67, users: 38, completions: 48, averageScore: 334 },
          { date: "2024-01-07", games: 72, users: 42, completions: 52, averageScore: 347 },
        ],
        difficultyBreakdown: [
          { difficulty: "Beginner", count: 456, successRate: 85.2, color: "#10b981" },
          { difficulty: "Intermediate", count: 312, successRate: 68.7, color: "#f59e0b" },
          { difficulty: "Expert", count: 124, successRate: 34.6, color: "#ef4444" },
        ],
        multiplayerStats: {
          totalRooms: 89,
          activeRooms: 12,
          averagePlayersPerRoom: 2.8,
          cooperativeGames: 34,
          competitiveGames: 42,
          speedrunGames: 13,
        },
      })
      setLoading(false)
    }, 1000)
  }

  const refreshData = async () => {
    setRefreshing(true)
    await loadAnalyticsData()
    setRefreshing(false)
  }

  const exportData = () => {
    // Simulate data export
    console.log("[v0] Exporting analytics data...")
    const dataStr = JSON.stringify(analyticsData, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `analytics-${new Date().toISOString().split("T")[0]}.json`
    link.click()
  }

  if (loading) {
    return (
      <div className="escape-room-bg min-h-screen p-4">
        <div className="max-w-7xl mx-auto">
          <Card>
            <CardContent className="p-8">
              <div className="flex flex-col items-center justify-center space-y-4">
                <LoadingSpinner size="lg" text="Loading analytics data..." />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (!analyticsData) return null

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes.toFixed(1)}m`
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins.toFixed(0)}m`
  }

  return (
    <div className="escape-room-bg min-h-screen p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <AnimatedCard animation="slide-up">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold flex items-center gap-2">
                    <BarChart3 className="h-6 w-6" />
                    Analytics Dashboard
                  </CardTitle>
                  <CardDescription>Comprehensive insights into game performance and user engagement</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Select value={timeRange} onValueChange={setTimeRange}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1d">Last 24h</SelectItem>
                      <SelectItem value="7d">Last 7 days</SelectItem>
                      <SelectItem value="30d">Last 30 days</SelectItem>
                      <SelectItem value="90d">Last 90 days</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="sm" onClick={refreshData} disabled={refreshing}>
                    <RefreshCw className={`h-4 w-4 mr-1 ${refreshing ? "animate-spin" : ""}`} />
                    Refresh
                  </Button>
                  <Button variant="outline" size="sm" onClick={exportData}>
                    <Download className="h-4 w-4 mr-1" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>
        </AnimatedCard>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatedCard delay={100} animation="slide-up">
            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Games</p>
                    <p className="text-2xl font-bold">
                      <AnimatedCounter value={analyticsData.gameStats.totalGames} />
                    </p>
                  </div>
                  <div className="p-2 bg-primary/10 rounded-full">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="mt-2">
                  <Badge variant="secondary" className="text-xs">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +12.5% from last week
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </AnimatedCard>

          <AnimatedCard delay={200} animation="slide-up">
            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Completion Rate</p>
                    <p className="text-2xl font-bold">
                      <AnimatedCounter value={analyticsData.gameStats.completionRate} suffix="%" />
                    </p>
                  </div>
                  <div className="p-2 bg-accent/10 rounded-full">
                    <Trophy className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <div className="mt-2">
                  <Progress value={analyticsData.gameStats.completionRate} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </AnimatedCard>

          <AnimatedCard delay={300} animation="slide-up">
            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Users</p>
                    <p className="text-2xl font-bold">
                      <AnimatedCounter value={analyticsData.userEngagement.dailyActiveUsers} />
                    </p>
                  </div>
                  <div className="p-2 bg-blue-500/10 rounded-full">
                    <Users className="h-6 w-6 text-blue-500" />
                  </div>
                </div>
                <div className="mt-2">
                  <p className="text-xs text-muted-foreground">
                    {analyticsData.userEngagement.weeklyActiveUsers} weekly •{" "}
                    {analyticsData.userEngagement.monthlyActiveUsers} monthly
                  </p>
                </div>
              </CardContent>
            </Card>
          </AnimatedCard>

          <AnimatedCard delay={400} animation="slide-up">
            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Avg Session</p>
                    <p className="text-2xl font-bold">
                      {formatDuration(analyticsData.userEngagement.averageSessionTime)}
                    </p>
                  </div>
                  <div className="p-2 bg-orange-500/10 rounded-full">
                    <Clock className="h-6 w-6 text-orange-500" />
                  </div>
                </div>
                <div className="mt-2">
                  <Badge variant="outline" className="text-xs">
                    {analyticsData.userEngagement.returnRate}% return rate
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </AnimatedCard>
        </div>

        {/* Main Analytics Tabs */}
        <AnimatedCard delay={500} animation="fade">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="puzzles">Puzzles</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="multiplayer">Multiplayer</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Games Over Time */}
                <Card>
                  <CardHeader>
                    <CardTitle>Games Over Time</CardTitle>
                    <CardDescription>Daily game activity and completion trends</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={analyticsData.timeSeriesData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" tickFormatter={(date) => new Date(date).toLocaleDateString()} />
                        <YAxis />
                        <Tooltip
                          labelFormatter={(date) => new Date(date).toLocaleDateString()}
                          formatter={(value, name) => [value, name === "games" ? "Games" : "Completions"]}
                        />
                        <Area
                          type="monotone"
                          dataKey="games"
                          stackId="1"
                          stroke="#8884d8"
                          fill="#8884d8"
                          fillOpacity={0.6}
                        />
                        <Area
                          type="monotone"
                          dataKey="completions"
                          stackId="2"
                          stroke="#82ca9d"
                          fill="#82ca9d"
                          fillOpacity={0.6}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Difficulty Distribution */}
                <Card>
                  <CardHeader>
                    <CardTitle>Difficulty Distribution</CardTitle>
                    <CardDescription>Game attempts by difficulty level</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={analyticsData.difficultyBreakdown}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ difficulty, count }) => `${difficulty}: ${count}`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="count"
                        >
                          {analyticsData.difficultyBreakdown.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* Score Trends */}
              <Card>
                <CardHeader>
                  <CardTitle>Average Score Trends</CardTitle>
                  <CardDescription>Player performance over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={analyticsData.timeSeriesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" tickFormatter={(date) => new Date(date).toLocaleDateString()} />
                      <YAxis />
                      <Tooltip
                        labelFormatter={(date) => new Date(date).toLocaleDateString()}
                        formatter={(value) => [value, "Average Score"]}
                      />
                      <Line type="monotone" dataKey="averageScore" stroke="#8884d8" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="puzzles" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Puzzle Performance Analysis</CardTitle>
                  <CardDescription>Success rates and completion times for each puzzle</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={analyticsData.puzzlePerformance}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="puzzleName" angle={-45} textAnchor="end" height={100} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="successRate" fill="#8884d8" name="Success Rate (%)" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {analyticsData.puzzlePerformance.map((puzzle, index) => (
                  <AnimatedCard key={puzzle.puzzleId} delay={index * 100} animation="slide-up">
                    <Card className="card-hover">
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold">{puzzle.puzzleName}</h4>
                            <Badge
                              variant={
                                puzzle.difficulty === "easy"
                                  ? "secondary"
                                  : puzzle.difficulty === "medium"
                                    ? "default"
                                    : puzzle.difficulty === "hard"
                                      ? "destructive"
                                      : "outline"
                              }
                            >
                              {puzzle.difficulty}
                            </Badge>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Success Rate</span>
                              <span className="font-medium">{puzzle.successRate.toFixed(1)}%</span>
                            </div>
                            <Progress value={puzzle.successRate} className="h-2" />
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="text-muted-foreground">Attempts</p>
                              <p className="font-medium">{puzzle.attempts.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Avg Time</p>
                              <p className="font-medium">{formatTime(puzzle.averageTime)}</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </AnimatedCard>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="users" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>User Engagement Metrics</CardTitle>
                    <CardDescription>Daily, weekly, and monthly active users</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Daily Active Users</span>
                        <span className="font-bold">{analyticsData.userEngagement.dailyActiveUsers}</span>
                      </div>
                      <Progress value={(analyticsData.userEngagement.dailyActiveUsers / 200) * 100} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Weekly Active Users</span>
                        <span className="font-bold">{analyticsData.userEngagement.weeklyActiveUsers}</span>
                      </div>
                      <Progress value={(analyticsData.userEngagement.weeklyActiveUsers / 500) * 100} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Monthly Active Users</span>
                        <span className="font-bold">{analyticsData.userEngagement.monthlyActiveUsers}</span>
                      </div>
                      <Progress
                        value={(analyticsData.userEngagement.monthlyActiveUsers / 1200) * 100}
                        className="h-2"
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Session Analytics</CardTitle>
                    <CardDescription>User session duration and return patterns</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center space-y-2">
                      <div className="text-3xl font-bold text-primary">
                        {formatDuration(analyticsData.userEngagement.averageSessionTime)}
                      </div>
                      <p className="text-sm text-muted-foreground">Average Session Duration</p>
                    </div>
                    <div className="text-center space-y-2">
                      <div className="text-3xl font-bold text-accent">
                        {analyticsData.userEngagement.returnRate.toFixed(1)}%
                      </div>
                      <p className="text-sm text-muted-foreground">User Return Rate</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="multiplayer" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="card-hover">
                  <CardContent className="p-6">
                    <div className="text-center space-y-2">
                      <div className="text-2xl font-bold">{analyticsData.multiplayerStats.totalRooms}</div>
                      <p className="text-sm text-muted-foreground">Total Rooms Created</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="card-hover">
                  <CardContent className="p-6">
                    <div className="text-center space-y-2">
                      <div className="text-2xl font-bold text-accent">{analyticsData.multiplayerStats.activeRooms}</div>
                      <p className="text-sm text-muted-foreground">Currently Active</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="card-hover">
                  <CardContent className="p-6">
                    <div className="text-center space-y-2">
                      <div className="text-2xl font-bold">
                        {analyticsData.multiplayerStats.averagePlayersPerRoom.toFixed(1)}
                      </div>
                      <p className="text-sm text-muted-foreground">Avg Players/Room</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Game Mode Distribution</CardTitle>
                  <CardDescription>Popularity of different multiplayer game modes</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart
                      data={[
                        { mode: "Competitive", count: analyticsData.multiplayerStats.competitiveGames },
                        { mode: "Cooperative", count: analyticsData.multiplayerStats.cooperativeGames },
                        { mode: "Speedrun", count: analyticsData.multiplayerStats.speedrunGames },
                      ]}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="mode" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      System Performance
                    </CardTitle>
                    <CardDescription>Real-time system metrics and health indicators</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>CPU Usage</span>
                        <span className="font-medium">23%</span>
                      </div>
                      <Progress value={23} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Memory Usage</span>
                        <span className="font-medium">67%</span>
                      </div>
                      <Progress value={67} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Database Load</span>
                        <span className="font-medium">45%</span>
                      </div>
                      <Progress value={45} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>API Response Time</span>
                        <span className="font-medium">124ms</span>
                      </div>
                      <Progress value={12.4} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Error Monitoring</CardTitle>
                    <CardDescription>Application errors and performance issues</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center space-y-2">
                      <div className="text-3xl font-bold text-accent">99.8%</div>
                      <p className="text-sm text-muted-foreground">Uptime (Last 30 days)</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="text-center">
                        <div className="text-lg font-bold">3</div>
                        <p className="text-muted-foreground">Errors (24h)</p>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold">0</div>
                        <p className="text-muted-foreground">Critical Issues</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </AnimatedCard>
      </div>
    </div>
  )
}
