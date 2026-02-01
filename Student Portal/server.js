/**
 * EduPortal - Fail-Safe Hackathon Server
 * Optimized for instant local running and demo.
 */
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Fail-Safe Auth API
app.post('/api/auth/login', (req, res) => {
    const { email, role } = req.body;
    console.log(`Login attempt: ${email} as ${role}`);

    // Accept all logins for the demo
    res.json({
        token: 'demo-jwt-token-12345',
        user: {
            id: 'demo-u1',
            email: email,
            role: role || 'STUDENT',
            name: email.split('@')[0] || 'Hackathon Guest'
        }
    });
});

// Fail-Safe Student Data API
app.get('/api/student/dashboard', (req, res) => {
    res.json({
        attendance: { total: 50, present: 46 },
        marks: [
            { title: 'Project Alpha', score: 95, maxScore: 100, course: { code: 'CS301', name: 'Software Eng' } },
            { title: 'Midterm Quiz', score: 88, maxScore: 100, course: { code: 'DB102', name: 'SQL Basics' } }
        ],
        assignments: [
            { title: 'Backend API Design', dueDate: '2026-02-10', course: { code: 'CS301', name: 'Software Engineering' } },
            { title: 'Schema Normalization', dueDate: '2026-02-12', course: { code: 'DB102', name: 'Database Systems' } }
        ],
        notices: [
            { id: 1, title: 'Hackathon Winning Design!', content: 'Our new UI is live and winning awards.', date: new Date(), category: 'Update' },
            { id: 2, title: 'Final Exams Schedule', content: 'Exams start from June 15th.', date: new Date(Date.now() - 86400000), category: 'Academic' }
        ]
    });
});

// Fail-Safe Faculty Data API
app.get('/api/faculty/dashboard', (req, res) => {
    res.json({
        courses: [
            { code: 'CS301', name: 'Software Engineering', students: 45, average: '82%' },
            { code: 'DB102', name: 'Database Systems', students: 38, average: '75%' }
        ],
        pendingGrading: 12,
        attendanceToday: '94%',
        notifications: [
            { title: 'Faculty Meeting', content: 'Discussion on curriculum updates at 3 PM.', date: new Date() }
        ]
    });
});

// Fail-Safe Admin Data API
app.get('/api/admin/dashboard', (req, res) => {
    res.json({
        stats: { users: 1250, courses: 45, departments: 8 },
        recentActivity: [
            { user: 'Dr. Sarah', action: 'Uploaded Grades', time: '2 mins ago' },
            { user: 'System', action: 'Daily Backup Completed', time: '1 hour ago' }
        ],
        systemHealth: 'Optimal'
    });
});

// Health Check
app.get('/api/health', (req, res) => res.json({ status: 'OK' }));

// Catch-all to serve the portal directly - Skips login entry by default
app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

app.listen(PORT, () => {
    console.log('--------------------------------------------------');
    console.log(`🚀 EduPortal is running at http://localhost:${PORT}`);
    console.log('   Mode: Hackathon Demo (Fail-Safe)');
    console.log('--------------------------------------------------');
});
