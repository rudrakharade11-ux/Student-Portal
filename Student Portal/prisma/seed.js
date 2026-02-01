const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
    console.log('Starting seed...');

    // 1. Cleanup
    await prisma.notice.deleteMany();
    await prisma.assignment.deleteMany();
    await prisma.mark.deleteMany();
    await prisma.attendance.deleteMany();
    await prisma.course.deleteMany();
    await prisma.profile.deleteMany();
    await prisma.user.deleteMany();

    const hashedPassword = await bcrypt.hash('admin123', 10);

    // 2. Create Users
    const student = await prisma.user.create({
        data: {
            email: 'student@university.edu',
            password: hashedPassword,
            role: 'STUDENT',
            profile: {
                create: { name: 'Alex Johnson', bio: 'Computer Science Sophomore' }
            }
        }
    });

    const faculty = await prisma.user.create({
        data: {
            email: 'prof@university.edu',
            password: hashedPassword,
            role: 'FACULTY',
            profile: {
                create: { name: 'Dr. Sarah Smith', bio: 'Professor of AI' }
            }
        }
    });

    const admin = await prisma.user.create({
        data: {
            email: 'admin@university.edu',
            password: hashedPassword,
            role: 'ADMIN',
            profile: {
                create: { name: 'System Administrator' }
            }
        }
    });

    // 3. Create Courses
    const cs101 = await prisma.course.create({
        data: {
            code: 'CS101',
            name: 'Introduction to Algorithms',
            facultyId: faculty.id
        }
    });

    const db201 = await prisma.course.create({
        data: {
            code: 'DB201',
            name: 'Database Engineering',
            facultyId: faculty.id
        }
    });

    // 4. Create Attendance
    await prisma.attendance.createMany({
        data: [
            { date: new Date(), status: 'PRESENT', studentId: student.id, courseId: cs101.id },
            { date: new Date(Date.now() - 86400000), status: 'PRESENT', studentId: student.id, courseId: cs101.id },
            { date: new Date(Date.now() - 172800000), status: 'ABSENT', studentId: student.id, courseId: db201.id },
        ]
    });

    // 5. Create Marks
    await prisma.mark.createMany({
        data: [
            { title: 'Midterm Exam', score: 85, maxScore: 100, studentId: student.id, courseId: cs101.id },
            { title: 'Project Part 1', score: 48, maxScore: 50, studentId: student.id, courseId: db201.id },
        ]
    });

    // 6. Create Assignments
    await prisma.assignment.createMany({
        data: [
            { title: 'B-Tree Implementation', description: 'Implement a B-Tree in C++', dueDate: new Date(Date.now() + 604800000), courseId: db201.id },
            { title: 'Sorting Analysis', description: 'Analyze O(n log n) algorithms', dueDate: new Date(Date.now() + 259200000), courseId: cs101.id },
        ]
    });

    // 7. Create Notices
    await prisma.notice.createMany({
        data: [
            { title: 'Hackathon 2026 Registration', content: 'Register by next Friday for the annual university hackathon.', category: 'Event', userId: admin.id },
            { title: 'Library Hours Extended', content: 'Library will be open 24/7 during finals week.', category: 'Notice', userId: admin.id },
        ]
    });

    console.log('Seed completed successfully!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
