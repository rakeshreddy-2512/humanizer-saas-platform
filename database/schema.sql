-- PostgreSQL schema bootstrap
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  hashed_password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reports (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  report_type VARCHAR(50) NOT NULL,
  input_text TEXT NOT NULL,
  output_text TEXT,
  score INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);
