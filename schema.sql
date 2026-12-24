-- Tables for University Advising. server.js runs this file when it starts.
CREATE TABLE IF NOT EXISTS picks (
  course  TEXT PRIMARY KEY,               -- one section per course
  section INTEGER NOT NULL CHECK (section > 0)
);
CREATE TABLE IF NOT EXISTS plan (
  id      INTEGER PRIMARY KEY CHECK (id = 1),
  sent_on TEXT NOT NULL                   -- empty until it goes to the advisor
);
