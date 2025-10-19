"use client"

import { type NextRequest, NextResponse } from "next/server"

// Mock leaderboard data (replace with actual database queries)
const mockLeaderboard = [
  {
    rank: 1,
    player_name: "SpeedRunner_Pro",
    total_score: 485,
    completion_time: 180,
    game_mode: "speedrun",
    difficulty: "expert",
    puzzles_solved: 8,
    completed_at: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    rank: 2,
    player_name: "PuzzleMaster",
    total_score: 470,
    completion_time: 195,
    game_mode: "competitive",
    difficulty: "expert",
    puzzles_solved: 8,
    completed_at: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    rank: 3,
    player_name: "TeamPlayer",
    total_score: 445,
    completion_time: 220,
    game_mode: "cooperative",
    difficulty: "intermediate",
    puzzles_solved: 6,
    completed_at: new Date(Date.now() - 10800000).toISOString(),
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const gameMode = searchParams.get("gameMode")
    const difficulty = searchParams.get("difficulty")
    const limit = Number.parseInt(searchParams.get("limit") || "50")

    let filteredLeaderboard = [...mockLeaderboard]

    // Apply filters
    if (gameMode) {
      filteredLeaderboard = filteredLeaderboard.filter((entry) => entry.game_mode === gameMode)
    }
    if (difficulty) {
      filteredLeaderboard = filteredLeaderboard.filter((entry) => entry.difficulty === difficulty)
    }

    // Limit results
    filteredLeaderboard = filteredLeaderboard.slice(0, limit)

    return NextResponse.json({
      success: true,
      data: filteredLeaderboard,
      total: filteredLeaderboard.length,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch leaderboard" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { playerName, totalScore, completionTime, gameMode, difficulty, puzzlesSolved, roomId } = body

    // Add new leaderboard entry
    const newEntry = {
      id: `entry_${Date.now()}`,
      player_name: playerName,
      total_score: totalScore,
      completion_time: completionTime,
      game_mode: gameMode,
      difficulty: difficulty,
      puzzles_solved: puzzlesSolved,
      room_id: roomId,
      completed_at: new Date().toISOString(),
    }

    // In production, this would be saved to database
    console.log("[v0] New leaderboard entry:", newEntry)

    return NextResponse.json({
      success: true,
      data: newEntry,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to save leaderboard entry" }, { status: 500 })
  }
}
