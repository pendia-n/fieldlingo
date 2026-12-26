CREATE TABLE IF NOT EXISTS field_practice (
 name TEXT NOT NULL REFERENCES players(name) ON DELETE CASCADE,
 game TEXT NOT NULL, case_id TEXT NOT NULL, response TEXT NOT NULL,
 completed INTEGER NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY(name,game,case_id)
);
CREATE TABLE IF NOT EXISTS field_editorial(id TEXT PRIMARY KEY, game TEXT NOT NULL, position INTEGER NOT NULL, draft TEXT NOT NULL, approval TEXT, UNIQUE(game,position));
CREATE INDEX IF NOT EXISTS field_editorial_game ON field_editorial(game,position);
CREATE TABLE IF NOT EXISTS field_profiles(
 name TEXT PRIMARY KEY REFERENCES players(name),
 revision INTEGER NOT NULL,
 body TEXT NOT NULL,
 active_session TEXT,
 touched INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS field_licenses(
 purchase TEXT PRIMARY KEY, name TEXT NOT NULL REFERENCES players(name),
 product TEXT NOT NULL, selected TEXT NOT NULL, customer TEXT NOT NULL,
 state TEXT NOT NULL, until INTEGER, updated INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS field_licenses_owner ON field_licenses(name);
CREATE TABLE IF NOT EXISTS field_events(
 id TEXT PRIMARY KEY, category TEXT NOT NULL, game TEXT, stamp INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS field_evidence(
 id TEXT PRIMARY KEY, name TEXT NOT NULL REFERENCES players(name), game TEXT NOT NULL,
 case_id TEXT NOT NULL, response TEXT NOT NULL, verdict INTEGER, feedback TEXT, reviewed_by TEXT,
 submitted INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS field_writing(
 name TEXT NOT NULL REFERENCES players(name) ON DELETE CASCADE,
 game TEXT NOT NULL, exercise TEXT NOT NULL, text TEXT NOT NULL,
 revision INTEGER NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY(name,game,exercise)
);
