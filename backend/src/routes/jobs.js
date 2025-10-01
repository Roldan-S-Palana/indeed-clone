import express from 'express';
import db from '../db.js';

const router = express.Router();

// GET /jobs/suggestions/jobs - get job title suggestions from Adzuna
router.get('/suggestions/jobs', async (req, res) => {
  try {
    const ADZUNA_APP_ID = process.env.ADZUNA_APP_ID;
    const ADZUNA_APP_KEY = process.env.ADZUNA_APP_KEY;
    const ADZUNA_BASE_URL = 'https://api.adzuna.com/v1/api/jobs/us';
    const url = `${ADZUNA_BASE_URL}/search/1?app_id=${ADZUNA_APP_ID}&app_key=${ADZUNA_APP_KEY}&results_per_page=50`;
    const response = await fetch(url);

    if (!response.ok) {
      return res.status(500).json({ error: 'Failed to fetch from Adzuna API' });
    }

    const data = await response.json();

    if (data.results && data.results.length > 0) {
      // Extract unique job titles
      const titles = [...new Set(data.results.map(job => job.title).filter(title => title && title.trim()))];
      res.json(titles.slice(0, 10)); // Return top 10 suggestions
    } else {
      res.json([]);
    }
  } catch (error) {
    console.error('Error fetching job suggestions:', error);
    res.status(500).json({ error: 'Failed to fetch job suggestions' });
  }
});

// GET /jobs/suggestions/locations - get location suggestions from Adzuna
router.get('/suggestions/locations', async (req, res) => {
  try {
    const ADZUNA_APP_ID = process.env.ADZUNA_APP_ID;
    const ADZUNA_APP_KEY = process.env.ADZUNA_APP_KEY;
    const ADZUNA_BASE_URL = 'https://api.adzuna.com/v1/api/jobs/us';
    const response = await fetch(`${ADZUNA_BASE_URL}/search/1?app_id=${ADZUNA_APP_ID}&app_key=${ADZUNA_APP_KEY}&results_per_page=50`);
    const data = await response.json();

    if (data.results) {
      // Extract unique locations
      const locations = [...new Set(data.results.map(job => job.location.display_name).filter(location => location))];
      res.json(locations.slice(0, 10)); // Return top 10 suggestions
    } else {
      res.json([]);
    }
  } catch (error) {
    console.error('Error fetching location suggestions:', error);
    res.status(500).json({ error: 'Failed to fetch location suggestions' });
  }
});

// GET /jobs/search - search jobs
router.get('/search', (req, res) => {
  try {
    const { title, location } = req.query;
    let query = 'SELECT * FROM job WHERE 1=1';
    const params = [];

    if (title) {
      query += ' AND title LIKE ?';
      params.push(`%${title}%`);
    }

    if (location) {
      query += ' AND location LIKE ?';
      params.push(`%${location}%`);
    }

    const stmt = db.prepare(query);
    const jobs = stmt.all(...params);
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /jobs - list all jobs
router.get('/', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM job');
    const jobs = stmt.all();
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /jobs/:id - single job
router.get('/:id', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM job WHERE id = ?');
    const job = stmt.get(req.params.id);
    if (job) {
      res.json(job);
    } else {
      res.status(404).json({ error: 'Job not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /jobs - create job (for employers)
router.post('/', (req, res) => {
  try {
    const { title, description, company, salary, location, requirements, employer_id } = req.body;
    const stmt = db.prepare('INSERT INTO job (title, description, company, salary, location, requirements, employer_id) VALUES (?, ?, ?, ?, ?, ?, ?)');
    const result = stmt.run(title, description, company, salary, location, requirements, employer_id);
    res.json({ id: result.lastInsertRowid });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /apply - apply to job
router.post('/apply', (req, res) => {
  try {
    const { user_id, job_id, resume, cover_letter } = req.body;
    const stmt = db.prepare('INSERT INTO application (user_id, job_id, resume, cover_letter) VALUES (?, ?, ?, ?)');
    const result = stmt.run(user_id, job_id, resume || '', cover_letter || '');
    res.json({ id: result.lastInsertRowid });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;