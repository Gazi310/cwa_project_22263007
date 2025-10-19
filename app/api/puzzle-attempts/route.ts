import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const res = await query("SELECT * FROM puzzle_attempts ORDER BY attempted_at DESC")
    return NextResponse.json(res.rows)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch puzzle attempts" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { session_id, puzzle_type, puzzle_id, user_answer, correct_answer, is_correct, hints_used, time_taken, points_earned } = body

    const res = await query(
      `INSERT INTO puzzle_attempts (session_id, puzzle_type, puzzle_id, user_answer, correct_answer, is_correct, hints_used, time_taken, points_earned)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
      [session_id, puzzle_type, puzzle_id, user_answer, correct_answer, is_correct, hints_used, time_taken, points_earned],
    )
    return NextResponse.json(res.rows[0], { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create puzzle attempt" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { id, session_id, puzzle_type, puzzle_id, user_answer, correct_answer, is_correct, hints_used, time_taken, points_earned } = body

    if (!id) {
      return NextResponse.json({ error: "Missing puzzle attempt id" }, { status: 400 })
    }

    const res = await query(
      `UPDATE puzzle_attempts SET session_id=$1, puzzle_type=$2, puzzle_id=$3, user_answer=$4, correct_answer=$5, is_correct=$6, hints_used=$7, time_taken=$8, points_earned=$9 WHERE id=$10 RETURNING *`,
      [session_id, puzzle_type, puzzle_id, user_answer, correct_answer, is_correct, hints_used, time_taken, points_earned, id],
    )
    return NextResponse.json(res.rows[0])
  } catch (error) {
    return NextResponse.json({ error: "Failed to update puzzle attempt" }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const url = new URL(request.url)
    const id = url.searchParams.get("id")
    if (!id) {
      return NextResponse.json({ error: "Missing puzzle attempt id" }, { status: 400 })
    }
    await query("DELETE FROM puzzle_attempts WHERE id=$1", [id])
    return NextResponse.json({ message: "Puzzle attempt deleted" })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete puzzle attempt" }, { status: 500 })
  }
}
