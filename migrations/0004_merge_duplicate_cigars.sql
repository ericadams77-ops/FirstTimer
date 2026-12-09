ALTER TABLE cigars RENAME TO cigars_before_merge;

CREATE TABLE cigars (
  id TEXT PRIMARY KEY,
  humidor_id INTEGER NOT NULL REFERENCES humidors(id),
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 100),
  brand TEXT NOT NULL DEFAULT '' CHECK (length(brand) <= 100),
  vitola TEXT NOT NULL DEFAULT '' CHECK (length(vitola) <= 100),
  quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 9007199254740991),
  notes TEXT NOT NULL DEFAULT ''
) STRICT;

CREATE INDEX cigar_match ON cigars(humidor_id, lower(trim(name)), lower(trim(brand)), lower(trim(vitola)));

-- A merged row disappears from the inventory, but its ID still deduplicates retries and imports.
CREATE TABLE cigar_receipts (
  id TEXT PRIMARY KEY
) STRICT;

CREATE TRIGGER cigar_remember_insert BEFORE INSERT ON cigars
BEGIN
  SELECT RAISE(IGNORE) WHERE EXISTS (SELECT 1 FROM cigar_receipts WHERE id = NEW.id);
  INSERT INTO cigar_receipts (id) VALUES (NEW.id);
END;

CREATE TRIGGER cigar_merge_after_update AFTER UPDATE OF humidor_id, name, brand, vitola ON cigars
BEGIN
  UPDATE cigars
  SET quantity = quantity + NEW.quantity,
      notes = CASE
        WHEN NEW.notes = '' OR notes = NEW.notes THEN notes
        WHEN notes = '' THEN NEW.notes
        ELSE notes || char(10) || char(10) || NEW.notes
      END
  WHERE rowid = (
    SELECT rowid FROM cigars
    WHERE humidor_id = NEW.humidor_id
      AND lower(trim(name)) = lower(trim(NEW.name))
      AND lower(trim(brand)) = lower(trim(NEW.brand))
      AND lower(trim(vitola)) = lower(trim(NEW.vitola))
      AND id <> NEW.id
    ORDER BY rowid LIMIT 1
  );

  DELETE FROM cigars WHERE id = NEW.id AND changes() > 0;
END;

-- Run the same merge for new entries, imports, edits, and moves.
CREATE TRIGGER cigar_merge_after_insert AFTER INSERT ON cigars
BEGIN
  UPDATE cigars SET humidor_id = NEW.humidor_id WHERE id = NEW.id;
END;

INSERT INTO cigars (id, humidor_id, name, brand, vitola, quantity, notes)
SELECT id, humidor_id, name, brand, vitola, quantity, notes FROM cigars_before_merge ORDER BY rowid;

DROP TABLE cigars_before_merge;
