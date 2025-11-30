-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  address TEXT UNIQUE NOT NULL,
  username TEXT,
  ens_name TEXT,
  twitter_handle TEXT,
  avatar_url TEXT,
  total_wagered NUMERIC(18, 2) DEFAULT 0,
  total_won NUMERIC(18, 2) DEFAULT 0,
  total_lost NUMERIC(18, 2) DEFAULT 0,
  win_rate NUMERIC(5, 2) DEFAULT 0,
  challenges_created INTEGER DEFAULT 0,
  challenges_accepted INTEGER DEFAULT 0,
  challenges_won INTEGER DEFAULT 0,
  biggest_win NUMERIC(18, 2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Challenges table
CREATE TABLE IF NOT EXISTS challenges (
  id TEXT PRIMARY KEY,
  creator_address TEXT NOT NULL,
  creator_username TEXT,
  opponent_address TEXT,
  opponent_username TEXT,
  opponent_ens TEXT,
  title TEXT NOT NULL,
  description TEXT,
  stake_amount NUMERIC(18, 2) NOT NULL,
  creator_side TEXT NOT NULL CHECK (creator_side IN ('yes', 'no')),
  opponent_side TEXT CHECK (opponent_side IN ('yes', 'no')),
  opponent_stake NUMERIC(18, 2),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'resolved', 'expired', 'cancelled')),
  oracle_type TEXT NOT NULL CHECK (oracle_type IN ('polymarket', 'azuro', 'chainlink')),
  market_id TEXT,
  condition_id TEXT,
  chainlink_feed TEXT,
  resolution_criteria TEXT NOT NULL,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  resolved_at TIMESTAMP WITH TIME ZONE,
  winner_address TEXT,
  transaction_hash TEXT,
  tweet_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Bets table (for tracking individual bets within challenges)
CREATE TABLE IF NOT EXISTS bets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  challenge_id TEXT NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
  user_address TEXT NOT NULL,
  side TEXT NOT NULL CHECK (side IN ('yes', 'no')),
  amount NUMERIC(18, 2) NOT NULL,
  transaction_hash TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_challenges_creator ON challenges(creator_address);
CREATE INDEX IF NOT EXISTS idx_challenges_opponent ON challenges(opponent_address);
CREATE INDEX IF NOT EXISTS idx_challenges_status ON challenges(status);
CREATE INDEX IF NOT EXISTS idx_challenges_expires_at ON challenges(expires_at);
CREATE INDEX IF NOT EXISTS idx_challenges_market_id ON challenges(market_id);
CREATE INDEX IF NOT EXISTS idx_bets_challenge ON bets(challenge_id);
CREATE INDEX IF NOT EXISTS idx_bets_user ON bets(user_address);

-- Functions
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_challenges_updated_at BEFORE UPDATE ON challenges
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

