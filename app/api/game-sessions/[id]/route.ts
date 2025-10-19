import { type NextRequest, NextResponse } from "next/server"

// Mock database - replace with actual Supabase when integrated
const gameSessions: any[] = []

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const sessionId = Number.parseInt(params.id)
    const session = gameSessions.find((s) => s.id === sessionId)

    if (!session) {
      return NextResponse.json(
        {
          success: false,
          error: "Game session not found",
        },
        { status: 404 },
      )
    }

    return NextResponse.json({
      success: true,
      data: session,
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch game session",
      },
      { status: 500 },
    )
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const sessionId = Number.parseInt(params.id)
    const body = await request.json()

    const sessionIndex = gameSessions.findIndex((s) => s.id === sessionId)

    if (sessionIndex === -1) {
      return NextResponse.json(
        {
          success: false,
          error: "Game session not found",
        },
        { status: 404 },
      )
    }

    // Update session with new data
    gameSessions[sessionIndex] = {
      ...gameSessions[sessionIndex],
      ...body,
      id: sessionId, // Ensure ID doesn't change
    }

    return NextResponse.json({
      success: true,
      data: gameSessions[sessionIndex],
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to update game session",
      },
      { status: 500 },
    )
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const sessionId = Number.parseInt(params.id)
    const sessionIndex = gameSessions.findIndex((s) => s.id === sessionId)

    if (sessionIndex === -1) {
      return NextResponse.json(
        {
          success: false,
          error: "Game session not found",
        },
        { status: 404 },
      )
    }

    gameSessions.splice(sessionIndex, 1)

    return NextResponse.json({
      success: true,
      message: "Game session deleted successfully",
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete game session",
      },
      { status: 500 },
    )
  }
}
