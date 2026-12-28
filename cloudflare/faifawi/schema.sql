CREATE TABLE IF NOT EXISTS votes (
  category TEXT NOT NULL CHECK (category IN ('hotels','parks','cafes','photo-spots')),
  voter_id TEXT NOT NULL,
  place_id TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (category, voter_id)
);
CREATE INDEX IF NOT EXISTS votes_by_place ON votes(category, place_id);

-- Existing databases: SQLite cannot alter a CHECK constraint in place.
-- Recreate the votes table with the constraint above and copy rows before
-- deploying the Worker change, otherwise photo-spots votes will be rejected.
