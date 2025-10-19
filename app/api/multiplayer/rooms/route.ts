"use client"

import { type NextRequest, NextResponse } from "next/server"

// Mock data store (replace with actual database in production)
const rooms: any[] = []
const roomPlayers: any[] = []

export async function GET() {
  try {
    // Return all active rooms with player counts
    const roomsWithPlayers = rooms.map((room) => ({
      ...room,
      playerCount: roomPlayers.filter((p) => p.room_id === room.id).length,
      players: roomPlayers.filter((p) => p.room_id === room.id),
    }))

    return NextResponse.json({
      success: true,
      data: roomsWithPlayers,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch rooms" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, hostPlayerName, gameMode, difficulty, maxPlayers } = body

    // Create new room
    const newRoom = {
      id: `room_${Date.now()}`,
      name,
      host_player_id: `player_${Date.now()}`,
      game_mode: gameMode || "competitive",
      difficulty: difficulty || "intermediate",
      max_players: maxPlayers || 4,
      status: "waiting",
      time_limit: 900,
      created_at: new Date().toISOString(),
    }

    // Add host player
    const hostPlayer = {
      id: `player_${Date.now()}`,
      room_id: newRoom.id,
      player_name: hostPlayerName,
      player_avatar: hostPlayerName.charAt(0).toUpperCase(),
      score: 0,
      is_ready: false,
      is_host: true,
      status: "active",
      joined_at: new Date().toISOString(),
    }

    rooms.push(newRoom)
    roomPlayers.push(hostPlayer)

    return NextResponse.json({
      success: true,
      data: { room: newRoom, player: hostPlayer },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to create room" }, { status: 500 })
  }
}
