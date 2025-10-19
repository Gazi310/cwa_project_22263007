-- Create game_sessions table
CREATE TABLE IF NOT EXISTS game_sessions (
  id SERIAL PRIMARY KEY,
  player_name VARCHAR(100),
  start_time TIMESTAMP,
  end_time TIMESTAMP,
  total_score INTEGER,
  puzzles_solved INTEGER,
  time_remaining INTEGER,
  completed BOOLEAN,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create puzzle_attempts table
CREATE TABLE IF NOT EXISTS puzzle_attempts (
  id SERIAL PRIMARY KEY,
  session_id INTEGER REFERENCES game_sessions(id) ON DELETE CASCADE,
  puzzle_id VARCHAR(50),
  attempt_number INTEGER,
  answer TEXT,
  correct BOOLEAN,
  attempt_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
