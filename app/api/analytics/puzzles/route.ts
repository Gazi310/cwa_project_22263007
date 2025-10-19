import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // Mock puzzle performance data
    const puzzleData = [
      {
        puzzleId: "1",
        puzzleName: "Digital Lock",
        attempts: 2341,
        successRate: 78.5,
        averageTime: 125,
        difficulty: "easy",
        hintsUsed: 1456,
        averageAttempts: 2.3,
      },
      {
        puzzleId: "2",
        puzzleName: "Ancient Riddle",
        attempts: 2156,
        successRate: 82.3,
        averageTime: 98,
        difficulty: "easy",
        hintsUsed: 1234,
        averageAttempts: 1.8,
      },
      {
        puzzleId: "3",
        puzzleName: "Pattern Recognition",
        attempts: 1987,
        successRate: 65.4,
        averageTime: 156,
        difficulty: "medium",
        hintsUsed: 1678,
        averageAttempts: 3.1,
      },
      {
        puzzleId: "4",
        puzzleName: "Mathematical Mystery",
        attempts: 1823,
        successRate: 59.8,
        averageTime: 189,
        difficulty: "medium",
        hintsUsed: 1543,
        averageAttempts: 3.4,
      },
      {
        puzzleId: "5",
        puzzleName: "Logic Gate Challenge",
        attempts: 1456,
        successRate: 45.2,
        averageTime: 234,
        difficulty: "hard",
        hintsUsed: 1234,
        averageAttempts: 4.2,
      },
      {
        puzzleId: "6",
        puzzleName: "Caesar's Secret",
        attempts: 1234,
        successRate: 41.8,
        averageTime: 267,
        difficulty: "hard",
        hintsUsed: 1098,
        averageAttempts: 4.6,
      },
      {
        puzzleId: "7",
        puzzleName: "Visual Pattern",
        attempts: 1678,
        successRate: 72.1,
        averageTime: 89,
        difficulty: "easy",
        hintsUsed: 987,
        averageAttempts: 2.1,
      },
      {
        puzzleId: "8",
        puzzleName: "Fibonacci's Lock",
        attempts: 987,
        successRate: 28.4,
        averageTime: 345,
        difficulty: "expert",
        hintsUsed: 876,
        averageAttempts: 5.8,
      },
    ]

    return NextResponse.json({
      success: true,
      data: puzzleData,
      summary: {
        totalPuzzles: puzzleData.length,
        averageSuccessRate: puzzleData.reduce((sum, p) => sum + p.successRate, 0) / puzzleData.length,
        totalAttempts: puzzleData.reduce((sum, p) => sum + p.attempts, 0),
        averageCompletionTime: puzzleData.reduce((sum, p) => sum + p.averageTime, 0) / puzzleData.length,
      },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch puzzle analytics" }, { status: 500 })
  }
}
