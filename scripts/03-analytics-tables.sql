-- Analytics and tracking tables for comprehensive dashboard

-- User sessions tracking
CREATE TABLE IF NOT EXISTS user_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id VARCHAR(100) NOT NULL,
    user_identifier VARCHAR(100), -- Could be IP, user ID, or anonymous ID
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    ended_at TIMESTAMP WITH TIME ZONE,
    duration_seconds INTEGER,
    pages_visited INTEGER DEFAULT 0,
    games_played INTEGER DEFAULT 0,
    games_completed INTEGER DEFAULT 0,
    total_score INTEGER DEFAULT 0,
    device_type VARCHAR(50),
    browser VARCHAR(50),
    location VARCHAR(100)
);

-- Game analytics events
CREATE TABLE IF NOT EXISTS game_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id VARCHAR(100) NOT NULL,
    event_type VARCHAR(50) NOT NULL, -- 'game_start', 'puzzle_attempt', 'puzzle_solved', 'game_complete', 'hint_used'
    game_mode VARCHAR(20), -- 'single', 'multiplayer'
    difficulty VARCHAR(20),
    puzzle_id VARCHAR(50),
    event_data JSONB, -- Additional event-specific data
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Daily aggregated statistics
CREATE TABLE IF NOT EXISTS daily_stats (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    date DATE NOT NULL,
    total_sessions INTEGER DEFAULT 0,
    unique_users INTEGER DEFAULT 0,
    total_games INTEGER DEFAULT 0,
    completed_games INTEGER DEFAULT 0,
    average_session_duration DECIMAL(10,2) DEFAULT 0,
    average_game_score DECIMAL(10,2) DEFAULT 0,
    total_puzzle_attempts INTEGER DEFAULT 0,
    total_hints_used INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(date)
);

-- Puzzle performance analytics
CREATE TABLE IF NOT EXISTS puzzle_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    puzzle_id VARCHAR(50) NOT NULL,
    date DATE NOT NULL,
    total_attempts INTEGER DEFAULT 0,
    successful_attempts INTEGER DEFAULT 0,
    total_time_spent INTEGER DEFAULT 0, -- in seconds
    hints_used INTEGER DEFAULT 0,
    average_attempts_to_solve DECIMAL(5,2) DEFAULT 0,
    success_rate DECIMAL(5,2) DEFAULT 0,
    UNIQUE(puzzle_id, date)
);

-- User behavior tracking
CREATE TABLE IF NOT EXISTS user_behavior (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id VARCHAR(100) NOT NULL,
    action_type VARCHAR(50) NOT NULL, -- 'click', 'hover', 'scroll', 'focus', 'blur'
    element_id VARCHAR(100),
    element_type VARCHAR(50),
    page_url VARCHAR(200),
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    additional_data JSONB
);

-- Performance monitoring
CREATE TABLE IF NOT EXISTS performance_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    metric_type VARCHAR(50) NOT NULL, -- 'page_load', 'api_response', 'database_query'
    metric_name VARCHAR(100) NOT NULL,
    value DECIMAL(10,3) NOT NULL, -- milliseconds or other unit
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    additional_context JSONB
);

-- Error tracking
CREATE TABLE IF NOT EXISTS error_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    error_type VARCHAR(50) NOT NULL, -- 'javascript', 'api', 'database', 'network'
    error_message TEXT NOT NULL,
    stack_trace TEXT,
    user_agent VARCHAR(500),
    page_url VARCHAR(200),
    session_id VARCHAR(100),
    severity VARCHAR(20) DEFAULT 'medium', -- 'low', 'medium', 'high', 'critical'
    resolved BOOLEAN DEFAULT FALSE,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_user_sessions_started_at ON user_sessions(started_at);
CREATE INDEX IF NOT EXISTS idx_user_sessions_session_id ON user_sessions(session_id);
CREATE INDEX IF NOT EXISTS idx_game_events_timestamp ON game_events(timestamp);
CREATE INDEX IF NOT EXISTS idx_game_events_session_id ON game_events(session_id);
CREATE INDEX IF NOT EXISTS idx_game_events_event_type ON game_events(event_type);
CREATE INDEX IF NOT EXISTS idx_daily_stats_date ON daily_stats(date);
CREATE INDEX IF NOT EXISTS idx_puzzle_analytics_date ON puzzle_analytics(date);
CREATE INDEX IF NOT EXISTS idx_puzzle_analytics_puzzle_id ON puzzle_analytics(puzzle_id);
CREATE INDEX IF NOT EXISTS idx_user_behavior_timestamp ON user_behavior(timestamp);
CREATE INDEX IF NOT EXISTS idx_performance_metrics_timestamp ON performance_metrics(timestamp);
CREATE INDEX IF NOT EXISTS idx_error_logs_timestamp ON error_logs(timestamp);
CREATE INDEX IF NOT EXISTS idx_error_logs_severity ON error_logs(severity);

-- Views for common analytics queries
CREATE OR REPLACE VIEW daily_user_engagement AS
SELECT 
    date,
    unique_users as daily_active_users,
    total_sessions,
    ROUND(average_session_duration / 60.0, 1) as avg_session_minutes,
    ROUND((completed_games::DECIMAL / NULLIF(total_games, 0)) * 100, 1) as completion_rate
FROM daily_stats
ORDER BY date DESC;

CREATE OR REPLACE VIEW puzzle_performance_summary AS
SELECT 
    pa.puzzle_id,
    SUM(pa.total_attempts) as total_attempts,
    ROUND(AVG(pa.success_rate), 1) as avg_success_rate,
    ROUND(AVG(pa.total_time_spent::DECIMAL / NULLIF(pa.successful_attempts, 0)), 0) as avg_solve_time_seconds,
    SUM(pa.hints_used) as total_hints_used,
    ROUND(AVG(pa.average_attempts_to_solve), 1) as avg_attempts_to_solve
FROM puzzle_analytics pa
GROUP BY pa.puzzle_id
ORDER BY avg_success_rate DESC;

CREATE OR REPLACE VIEW real_time_metrics AS
SELECT 
    COUNT(DISTINCT session_id) as active_sessions,
    COUNT(*) as total_events,
    COUNT(CASE WHEN event_type = 'game_start' THEN 1 END) as games_started,
    COUNT(CASE WHEN event_type = 'game_complete' THEN 1 END) as games_completed
FROM game_events 
WHERE timestamp >= NOW() - INTERVAL '1 hour';
