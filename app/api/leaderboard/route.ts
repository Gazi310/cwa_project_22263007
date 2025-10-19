import { NextResponse } from "next/server"

// Mock database - replace with actual Supabase when integrated
const gameSessions: any[] = []

export async function GET() {
  try {
    // Get completed sessions and sort by score
    const completedSessions = gameSessions
      .filter((session) => session.completed)
      .map((session) => ({
        player_name: session.player_name,
        total_score: session.total_score,
        puzzles_solved: session.puzzles_solved,
        time_remaining: session.time_remaining,
        completion_time_minutes:
          session.end_time && session.start_time
            ? Math.round((new Date(session.end_time).getTime() - new Date(session.start_time).getTime()) / 60000)
            : null,
        completed_at: session.end_time,
      }))
      .sort((a, b) => {
        // Sort by score (desc), then time remaining (desc), then completion time (asc)
        if (b.total_score !== a.total_score) return b.total_score - a.total_score
        if (b.time_remaining !== a.time_remaining) return b.time_remaining - a.time_remaining
        return (a.completion_time_minutes || 0) - (b.completion_time_minutes || 0)
      })
      .slice(0, 10) // Top 10

    return NextResponse.json({
      success: true,
      data: completedSessions,
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch leaderboard",
      },
      { status: 500 },
    )
  }
}
