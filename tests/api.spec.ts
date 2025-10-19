import { test, expect, request, APIRequestContext } from "@playwright/test"

test.describe("Game Sessions API", () => {
  let apiContext: APIRequestContext

  test.beforeAll(async ({ playwright }) => {
    apiContext = await request.newContext({
      baseURL: "http://localhost:3000/api/game-sessions",
    })
  })

  test("GET / should return list of game sessions", async () => {
    const response = await apiContext.get("/")
    expect(response.ok()).toBeTruthy()
    const data = await response.json()
    expect(Array.isArray(data)).toBe(true)
  })

  test("POST / should create a new game session", async () => {
    const newSession = {
      player_name: "Test Player",
      start_time: new Date().toISOString(),
      end_time: null,
      total_score: 0,
      puzzles_solved: 0,
      time_remaining: 900,
      completed: false,
    }
    const response = await apiContext.post("/", { data: newSession })
    expect(response.ok()).toBeTruthy()
    const data = await response.json()
    expect(data).toHaveProperty("id")
    expect(data.player_name).toBe(newSession.player_name)
  })
})

test.describe("Puzzle Attempts API", () => {
  let apiContext: APIRequestContext

  test.beforeAll(async ({ playwright }) => {
    apiContext = await request.newContext({
      baseURL: "http://localhost:3000/api/puzzle-attempts",
    })
  })

  test("GET / should return list of puzzle attempts", async () => {
    const response = await apiContext.get("/")
    expect(response.ok()).toBeTruthy()
    const data = await response.json()
    expect(Array.isArray(data)).toBe(true)
  })

  test("POST / should create a new puzzle attempt", async () => {
    const newAttempt = {
      session_id: 1,
      puzzle_type: "riddle",
      puzzle_id: "1",
      user_answer: "keyboard",
      correct_answer: "keyboard",
      is_correct: true,
      hints_used: 0,
      time_taken: 30,
      points_earned: 20,
    }
    const response = await apiContext.post("/", { data: newAttempt })
    expect(response.ok()).toBeTruthy()
    const data = await response.json()
    expect(data).toHaveProperty("id")
    expect(data.puzzle_id).toBe(newAttempt.puzzle_id)
  })
})
