const express = require('express');
const multer = require('multer');
const { spawn } = require('child_process');
const mysql = require('mysql2/promise');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

const dbPool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'SecurePassword123',
    database: 'talentstream_db',
    waitForConnections: true,
    connectionLimit: 10
});

app.post('/api/applications', upload.single('resume'), async (req, res) => {
    const { jobId, candidateId } = req.body;
    const resumePath = req.file ? req.file.path : null;

    if (!jobId || !candidateId || !resumePath) {
        return res.status(400).json({ error: 'Missing compulsory application payload parameters.' });
    }

    try {
        const [jobs] = await dbPool.query('SELECT description FROM jobs WHERE id = ?', [jobId]);
        if (jobs.length === 0) {
            return res.status(404).json({ error: 'Target job posting not found.' });
        }
        const jobDescription = jobs[0].description;

        const pythonProcess = spawn('python', ['screen_engine.py', resumePath, jobDescription]);
        
        let engineData = '';
        pythonProcess.stdout.on('data', (chunk) => {
            engineData += chunk.toString();
        });

        pythonProcess.on('close', async (statusCode) => {
            if (statusCode !== 0) {
                return res.status(500).json({ error: 'AI processing sub-layer execution crash.' });
            }

            try {
                const result = JSON.parse(engineData.trim());
                const matchPercentage = parseFloat(result.similarity_score);

                const [insertResult] = await dbPool.query(
                    'INSERT INTO applications (job_id, candidate_id, resume_url, ai_match_score) VALUES (?, ?, ?, ?)',
                    [jobId, candidateId, resumePath, matchPercentage]
                );

                return res.status(201).json({
                    message: 'Application processed successfully.',
                    applicationId: insertResult.insertId,
                    aiMatchScore: matchPercentage
                });
            } catch (parseErr) {
                return res.status(500).json({ error: 'Failed to process AI output stream.' });
            }
        });

    } catch (dbError) {
        return res.status(500).json({ error: 'Internal system data layer fault.' });
    }
});

app.get('/api/jobs/:jobId/applicants', async (req, res) => {
    try {
        const [applicants] = await dbPool.query(
            `SELECT a.id, u.name, u.email, a.resume_url, a.ai_match_score, a.applied_at 
             FROM applications a 
             JOIN users u ON a.candidate_id = u.id 
             WHERE a.job_id = ? 
             ORDER BY a.ai_match_score DESC`, 
            [req.params.jobId]
        );
        res.json(applicants);
    } catch (err) {
        res.status(500).json({ error: 'Database pipeline fetch failed.' });
    }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`TalentStream core backend serving on port ${PORT}`));