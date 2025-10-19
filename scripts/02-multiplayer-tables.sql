-- Adding multiplayer and leaderboard tables to support real-time features

-- Multiplayer game rooms
CREATE TABLE IF NOT EXISTS multiplayer_rooms (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    host_player_id UUID NOT NULL,
    game_mode VARCHAR(20) NOT NULL CHECK (game_mode IN ('competitive', 'cooperative', 'speedrun')),
    difficulty VARCHAR(20) NOT NULL CHECK (difficulty IN ('beginner', 'intermediate', 'expert')),
    max_players INTEGER NOT NULL DEFAULT 4,
    status VARCHAR(20) NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'playing', 'finished')),
    time_limit INTEGER NOT NULL DEFAULT 900, -- seconds
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    started_at TIMESTAMP WITH TIME ZONE,
    finished_at TIMESTAMP WITH TIME ZONE
);

-- Players in multiplayer rooms
CREATE TABLE IF NOT EXISTS room_players (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    room_id UUID NOT NULL REFERENCES multiplayer_rooms(id) ON DELETE CASCADE,
    player_name VARCHAR(50) NOT NULL,
    player_avatar VARCHAR(5) NOT NULL,
    score INTEGER NOT NULL DEFAULT 0,
    is_ready BOOLEAN NOT NULL DEFAULT FALSE,
    is_host BOOLEAN NOT NULL DEFAULT FALSE,
    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'disconnected', 'finished')),
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(room_id, player_name)
);

-- Multiplayer puzzle attempts
CREATE TABLE IF NOT EXISTS multiplayer_puzzle_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    room_id UUID NOT NULL REFERENCES multiplayer_rooms(id) ON DELETE CASCADE,
    player_name VARCHAR(50) NOT NULL,
    puzzle_id VARCHAR(50) NOT NULL,
    answer_given VARCHAR(200) NOT NULL,
    is_correct BOOLEAN NOT NULL,
    points_earned INTEGER NOT NULL DEFAULT 0,
    attempted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Global leaderboard
CREATE TABLE IF NOT EXISTS global_leaderboard (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    player_name VARCHAR(50) NOT NULL,
    total_score INTEGER NOT NULL,
    completion_time INTEGER NOT NULL, -- seconds
    game_mode VARCHAR(20) NOT NULL,
    difficulty VARCHAR(20) NOT NULL,
    puzzles_solved INTEGER NOT NULL,
    room_id UUID REFERENCES multiplayer_rooms(id),
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Chat messages for multiplayer rooms
CREATE TABLE IF NOT EXISTS room_chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    room_id UUID NOT NULL REFERENCES multiplayer_rooms(id) ON DELETE CASCADE,
    player_name VARCHAR(50) NOT NULL,
    message TEXT NOT NULL,
    message_type VARCHAR(20) NOT NULL DEFAULT 'chat' CHECK (message_type IN ('chat', 'system')),
    sent_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for better performance
CREATE INDEX IF NOT EXISTS idx_multiplayer_rooms_status ON multiplayer_rooms(status);
CREATE INDEX IF NOT EXISTS idx_room_players_room_id ON room_players(room_id);
CREATE INDEX IF NOT EXISTS idx_global_leaderboard_score ON global_leaderboard(total_score DESC);
CREATE INDEX IF NOT EXISTS idx_room_chat_messages_room_id ON room_chat_messages(room_id, sent_at);

-- View for leaderboard rankings
CREATE OR REPLACE VIEW leaderboard_rankings AS
SELECT 
    ROW_NUMBER() OVER (ORDER BY total_score DESC, completion_time ASC) as rank,
    player_name,
    total_score,
    completion_time,
    game_mode,
    difficulty,
    puzzles_solved,
    completed_at
FROM global_leaderboard
ORDER BY total_score DESC, completion_time ASC
LIMIT 100;
