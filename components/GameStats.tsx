"use client"
import { useState, useEffect } from "react"

interface GameSession {
  id: number
  player_name: string
  total_score: number
  puzzles_solved: number
  completed: boolean
  end_time: string | null
}

interface LeaderboardEntry {
  player_name: string
  total_score: number
  puzzles_solved: number
  time_remaining: number
  completion_time_minutes: number | null
  completed_at: string
}

const GameStats = () => {
  const [recentSessions, setRecentSessions] = useState<GameSession[]>([])
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchGameData()
  }, [])

  const fetchGameData = async () => {
    try {
      // Fetch recent game sessions
      const sessionsResponse = await fetch("/api/game-sessions")
      const sessionsData = await sessionsResponse.json()

      // Fetch leaderboard
      const leaderboardResponse = await fetch("/api/leaderboard")
      const leaderboardData = await leaderboardResponse.json()

      if (sessionsData.success) {
        setRecentSessions(sessionsData.data.slice(0, 5)) // Show last 5 sessions
      }

      if (leaderboardData.success) {
        setLeaderboard(leaderboardData.data)
      }
    } catch (error) {
      console.error("Failed to fetch game data:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="bg-gray-800 rounded-lg p-6 text-white">
        <h3 className="text-xl font-bold mb-4">Game Statistics</h3>
        <p>Loading game data...</p>
      </div>
    )
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6 text-white space-y-6">
      <h3 className="text-xl font-bold mb-4">Game Statistics</h3>

      {/* Recent Sessions */}
      <div>
        <h4 className="text-lg font-semibold mb-3 text-amber-400">Recent Game Sessions</h4>
        {recentSessions.length > 0 ? (
          <div className="space-y-2">
            {recentSessions.map((session) => (
              <div key={session.id} className="bg-gray-700 rounded p-3 flex justify-between items-center">
                <div>
                  <span className="font-medium">{session.player_name}</span>
                  <span
                    className={`ml-2 px-2 py-1 rounded text-xs ${session.completed ? "bg-green-600" : "bg-yellow-600"}`}
                  >
                    {session.completed ? "Completed" : "In Progress"}
                  </span>
                </div>
                <div className="text-right">
                  <div>Score: {session.total_score}</div>
                  <div className="text-sm text-gray-400">Puzzles: {session.puzzles_solved}/4</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400">No game sessions yet. Start playing to see your stats!</p>
        )}
      </div>

      {/* Leaderboard */}
      <div>
        <h4 className="text-lg font-semibold mb-3 text-amber-400">Top Players</h4>
        {leaderboard.length > 0 ? (
          <div className="space-y-2">
            {leaderboard.map((entry, index) => (
              <div key={index} className="bg-gray-700 rounded p-3 flex justify-between items-center">
                <div className="flex items-center">
                  <span className="bg-amber-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3">
                    {index + 1}
                  </span>
                  <span className="font-medium">{entry.player_name}</span>
                </div>
                <div className="text-right">
                  <div className="font-bold">{entry.total_score} pts</div>
                  <div className="text-sm text-gray-400">
                    {entry.completion_time_minutes}min • {entry.time_remaining}s left
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400">No completed games yet. Be the first to finish!</p>
        )}
      </div>

      <div className="pt-4 border-t border-gray-600">
        <button
          onClick={() => (window.location.href = "/escape-room")}
          className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded transition-colors"
        >
          Play Escape Room Game
        </button>
      </div>
    </div>
  )
}

export default GameStats
