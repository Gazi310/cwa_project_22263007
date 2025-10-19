import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const res = await query("SELECT * FROM game_sessions ORDER BY created_at DESC")
    return NextResponse.json(res.rows)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch game sessions" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { player_name, start_time, end_time, total_score, puzzles_solved, time_remaining, completed } = body

    const res = await query(
      `INSERT INTO game_sessions (player_name, start_time, end_time, total_score, puzzles_solved, time_remaining, completed)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [player_name, start_time, end_time, total_score, puzzles_solved, time_remaining, completed],
    )
    return NextResponse.json(res.rows[0], { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create game session" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { id, player_name, start_time, end_time, total_score, puzzles_solved, time_remaining, completed } = body

    if (!id) {
      return NextResponse.json({ error: "Missing session id" }, { status: 400 })
    }

    const res = await query(
      `UPDATE game_sessions SET player_name=$1, start_time=$2, end_time=$3, total_score=$4, puzzles_solved=$5, time_remaining=$6, completed=$7 WHERE id=$8 RETURNING *`,
      [player_name, start_time, end_time, total_score, puzzles_solved, time_remaining, completed, id],
    )
    return NextResponse.json(res.rows[0])
  } catch (error) {
    return NextResponse.json({ error: "Failed to update game session" }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const url = new URL(request.url)
    const id = url.searchParams.get("id")
    if (!id) {
      return NextResponse.json({ error: "Missing session id" }, { status: 400 })
    }
    await query("DELETE FROM game_sessions WHERE id=$1", [id])
    return NextResponse.json({ message: "Game session deleted" })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete game session" }, { status: 500 })
  }
}
