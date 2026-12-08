CREATE TABLE IF NOT EXISTS humidors (
  id INTEGER PRIMARY KEY CHECK (id BETWEEN 0 AND 3),
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 60)
) STRICT;

INSERT OR IGNORE INTO humidors (id, name) VALUES
  (0, 'Humidor 1'), (1, 'Humidor 2'), (2, 'Humidor 3'), (3, 'Humidor 4');

CREATE TABLE IF NOT EXISTS cigars (
  id TEXT PRIMARY KEY,
  humidor_id INTEGER NOT NULL REFERENCES humidors(id),
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 100),
  brand TEXT NOT NULL DEFAULT '' CHECK (length(brand) <= 100),
  vitola TEXT NOT NULL DEFAULT '' CHECK (length(vitola) <= 100),
  quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 99999),
  notes TEXT NOT NULL DEFAULT '' CHECK (length(notes) <= 500)
) STRICT;
