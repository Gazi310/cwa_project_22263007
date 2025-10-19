import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const timeRange = searchParams.get("timeRange") || "7d"

    // Mock analytics data - in production, this would query your database
    const analyticsData = {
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
      timeSeriesData: generateTimeSeriesData(timeRange),
      difficultyBreakdown: [
        { difficulty: "Beginner", count: 456, successRate: 85.2, color: "#10b981" },
        { difficulty: "Intermediate", count: 312, successRate: 68.7, color: "#f59e0b" },
        { difficulty: "Expert", count: 124, successRate: 34.6, color: "#ef4444" },
      ],
    }

    return NextResponse.json({
      success: true,
      data: analyticsData,
      timeRange,
      generatedAt: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch analytics data" }, { status: 500 })
  }
}

function generateTimeSeriesData(timeRange: string) {
  const days = timeRange === "1d" ? 1 : timeRange === "7d" ? 7 : timeRange === "30d" ? 30 : 90
  const data = []

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)

    data.push({
      date: date.toISOString().split("T")[0],
      games: Math.floor(Math.random() * 50) + 30,
      users: Math.floor(Math.random() * 30) + 15,
      completions: Math.floor(Math.random() * 40) + 20,
      averageScore: Math.floor(Math.random() * 100) + 250,
    })
  }

  return data
}
