import { NextResponse } from "next/server"

// Lambda-style serverless function for health checks
export async function GET() {
  const healthData = {
    status: "healthy",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    version: process.env.npm_package_version || "1.0.0",
    environment: process.env.NODE_ENV || "development",
    services: {
      database: await checkDatabaseHealth(),
      redis: await checkRedisHealth(),
      api: "operational",
    },
  }

  return NextResponse.json(healthData, {
    status: 200,
    headers: {
      "Cache-Control": "no-cache, no-store, must-revalidate",
      Pragma: "no-cache",
      Expires: "0",
    },
  })
}

async function checkDatabaseHealth(): Promise<string> {
  try {
    // Mock database health check
    // In real implementation, this would ping your database
    return "operational"
  } catch (error) {
    return "degraded"
  }
}

async function checkRedisHealth(): Promise<string> {
  try {
    // Mock Redis health check
    // In real implementation, this would ping Redis
    return "operational"
  } catch (error) {
    return "degraded"
  }
}
