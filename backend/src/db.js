import Database from 'better-sqlite3';

const db = new Database('./backend.db');

db.exec(`CREATE TABLE IF NOT EXISTS user (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role TEXT DEFAULT 'jobseeker',
  age INTEGER,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL
)`);

db.exec(`CREATE TABLE IF NOT EXISTS job (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  company TEXT NOT NULL,
  salary TEXT,
  location TEXT NOT NULL,
  requirements TEXT,
  employer_id TEXT,
  created_at INTEGER DEFAULT (strftime('%s', 'now')),
  FOREIGN KEY (employer_id) REFERENCES user(id)
)`);

db.exec(`CREATE TABLE IF NOT EXISTS application (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT,
  job_id INTEGER,
  resume TEXT,
  cover_letter TEXT,
  status TEXT DEFAULT 'pending',
  applied_at INTEGER DEFAULT (strftime('%s', 'now')),
  FOREIGN KEY (user_id) REFERENCES user(id),
  FOREIGN KEY (job_id) REFERENCES job(id)
)`);

// Insert sample jobs if table is empty
const jobCount = db.prepare('SELECT COUNT(*) as count FROM job').get();
if (jobCount.count === 0) {
  const insertJob = db.prepare('INSERT INTO job (title, description, company, salary, location, requirements) VALUES (?, ?, ?, ?, ?, ?)');
  insertJob.run('Software Engineer', 'Develop and maintain web applications using modern technologies.', 'Tech Corp', '$80,000 - $100,000', 'New York, NY', 'Experience with JavaScript, Node.js, React');
  insertJob.run('Data Analyst', 'Analyze data to provide insights for business decisions.', 'Data Inc', '$60,000 - $75,000', 'San Francisco, CA', 'Proficiency in SQL, Python, Excel');
  insertJob.run('Product Manager', 'Lead product development from ideation to launch.', 'Startup Co', '$90,000 - $120,000', 'Austin, TX', 'Experience in product management, Agile methodologies');
}

export default db;