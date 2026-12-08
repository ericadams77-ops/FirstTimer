CREATE TABLE humidors_new (
  id INTEGER PRIMARY KEY CHECK (id >= 0),
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 60),
  request_id TEXT UNIQUE
) STRICT;

INSERT INTO humidors_new (id, name)
SELECT id, name FROM humidors;

CREATE TABLE cigars_new (
  id TEXT PRIMARY KEY,
  humidor_id INTEGER NOT NULL REFERENCES humidors_new(id),
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 100),
  brand TEXT NOT NULL DEFAULT '' CHECK (length(brand) <= 100),
  vitola TEXT NOT NULL DEFAULT '' CHECK (length(vitola) <= 100),
  quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 99999),
  notes TEXT NOT NULL DEFAULT '' CHECK (length(notes) <= 500)
) STRICT;

INSERT INTO cigars_new (id, humidor_id, name, brand, vitola, quantity, notes)
SELECT id, humidor_id, name, brand, vitola, quantity, notes FROM cigars ORDER BY rowid;

DROP TABLE cigars;
DROP TABLE humidors;
ALTER TABLE humidors_new RENAME TO humidors;
ALTER TABLE cigars_new RENAME TO cigars;
