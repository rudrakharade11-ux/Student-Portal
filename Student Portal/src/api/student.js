const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { authMiddleware, checkRole } = require('../middleware/auth');
const prisma = new PrismaClient();

// Protected Student Dashboard Data
router.get('/dashboard', authMiddleware, checkRole(['STUDENT']), async (req, res) => {
    try {
        const studentId = req.user.id;

        const [attendance, marks, assignments, notices] = await Promise.all([
            prisma.attendance.findMany({ where: { studentId } }),
            prisma.mark.findMany({ where: { studentId }, include: { course: true } }),
            prisma.assignment.findMany({ include: { course: true }, orderBy: { dueDate: 'asc' } }),
            prisma.notice.findMany({ orderBy: { date: 'desc' }, take: 5 })
        ]);

        res.json({
            attendance: {
                total: attendance.length,
                present: attendance.filter(a => a.status === 'PRESENT').length,
            },
            marks,
            assignments,
            notices
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching student dashboard data' });
    }
});

module.exports = router;
