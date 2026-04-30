import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'PathWeaver AI Backend is running' });
});

app.get('/api/dna-mapping', (req, res) => {
  res.json({
    id: 1,
    strengths: ['Analytical Thinking', 'Problem Solving', 'Creativity'],
    recommendedPaths: ['Data Scientist', 'AI Engineer', 'UX Designer']
  });
});

app.post('/api/simulations', (req, res) => {
  const { path } = req.body;
  res.json({
    status: 'success',
    simulationResult: `Simulated 5 years in ${path || 'Selected'} career path.`,
    metrics: { salaryGrowth: '85%', jobSatisfaction: '92%' }
  });
});

app.get('/api/skill-quests', (req, res) => {
  res.json([
    { id: 101, title: 'Master React Context API', xp: 150 },
    { id: 102, title: 'Build a Machine Learning Model', xp: 300 }
  ]);
});

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../dist')));

// Catch-all route to serve the React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
