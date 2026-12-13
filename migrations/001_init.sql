-- App-owned schema for Jibber Jabble 3rd-Player Companion
-- Do not modify the managed neon_auth schema.

CREATE TABLE IF NOT EXISTS player_profiles (
  user_id TEXT PRIMARY KEY,
  display_name TEXT,
  total_xp INTEGER NOT NULL DEFAULT 0,
  total_games INTEGER NOT NULL DEFAULT 0,
  total_rounds_won INTEGER NOT NULL DEFAULT 0,
  total_rounds_played INTEGER NOT NULL DEFAULT 0,
  best_streak INTEGER NOT NULL DEFAULT 0,
  unlocked_personas JSONB NOT NULL DEFAULT '["classic"]'::jsonb,
  trophies JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS game_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  app_seat INTEGER NOT NULL CHECK (app_seat BETWEEN 1 AND 3),
  total_rounds INTEGER NOT NULL CHECK (total_rounds BETWEEN 1 AND 30),
  rounds_won INTEGER NOT NULL DEFAULT 0,
  score INTEGER NOT NULL DEFAULT 0,
  best_streak INTEGER NOT NULL DEFAULT 0,
  persona TEXT NOT NULL DEFAULT 'classic',
  rounds_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_game_sessions_user_created
  ON game_sessions (user_id, created_at DESC);
