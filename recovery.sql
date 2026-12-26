CREATE TABLE IF NOT EXISTS field_recovery(
 name TEXT PRIMARY KEY REFERENCES players(name) ON DELETE CASCADE,
 seed TEXT NOT NULL DEFAULT (hex(randomblob(32))),
 attempts INTEGER NOT NULL DEFAULT 0,
 until_ms INTEGER NOT NULL DEFAULT 0
);
INSERT OR IGNORE INTO field_recovery(name) SELECT name FROM players;
CREATE TRIGGER IF NOT EXISTS field_recovery_new AFTER INSERT ON players BEGIN
 INSERT OR IGNORE INTO field_recovery(name) VALUES(NEW.name);
END;
