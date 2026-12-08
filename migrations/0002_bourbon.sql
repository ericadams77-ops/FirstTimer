CREATE TABLE IF NOT EXISTS bourbons (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 100),
  distillery TEXT NOT NULL DEFAULT '' CHECK (length(distillery) <= 100),
  proof REAL CHECK (proof > 0 AND proof <= 200),
  quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 99999),
  notes TEXT NOT NULL DEFAULT '' CHECK (length(notes) <= 500)
) STRICT;
