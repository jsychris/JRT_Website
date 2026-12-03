CREATE TABLE ball_interest (
 id TEXT PRIMARY KEY,
 created TEXT NOT NULL,
 name TEXT NOT NULL,
 email TEXT NOT NULL,
 phone TEXT NOT NULL DEFAULT '',
 heard TEXT NOT NULL DEFAULT '',
 interests_json TEXT NOT NULL,
 message TEXT NOT NULL DEFAULT '',
 contacted_at TEXT,
 contacted_by TEXT
);
CREATE INDEX ball_interest_created ON ball_interest(created);
