// Simple analytics and instrumentation for tracking user interactions
interface AnalyticsEvent {
  event: string
  properties: Record<string, any>
  timestamp: number
  sessionId: string
}

class Analytics {
  private events: AnalyticsEvent[] = []
  private sessionId: string

  constructor() {
    this.sessionId = this.generateSessionId()
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  track(event: string, properties: Record<string, any> = {}) {
    const analyticsEvent: AnalyticsEvent = {
      event,
      properties: {
        ...properties,
        url: typeof window !== "undefined" ? window.location.href : "",
        userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "",
      },
      timestamp: Date.now(),
      sessionId: this.sessionId,
    }

    this.events.push(analyticsEvent)

    // Log to console for development
    console.log("[Analytics]", analyticsEvent)

    // Store in localStorage for persistence
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("analytics_events") || "[]"
      const allEvents = JSON.parse(stored)
      allEvents.push(analyticsEvent)

      // Keep only last 100 events
      if (allEvents.length > 100) {
        allEvents.splice(0, allEvents.length - 100)
      }

      localStorage.setItem("analytics_events", JSON.stringify(allEvents))
    }
  }

  getEvents(): AnalyticsEvent[] {
    return [...this.events]
  }

  getSessionEvents(): AnalyticsEvent[] {
    return this.events.filter((event) => event.sessionId === this.sessionId)
  }

  clearEvents() {
    this.events = []
    if (typeof window !== "undefined") {
      localStorage.removeItem("analytics_events")
    }
  }
}

export const analytics = new Analytics()

// Common event tracking functions
export const trackPageView = (page: string) => {
  analytics.track("page_view", { page })
}

export const trackButtonClick = (buttonName: string, location: string) => {
  analytics.track("button_click", { buttonName, location })
}

export const trackGameEvent = (action: string, gameData: Record<string, any>) => {
  analytics.track("game_event", { action, ...gameData })
}

export const trackEditorEvent = (action: string, editorData: Record<string, any>) => {
  analytics.track("editor_event", { action, ...editorData })
}
