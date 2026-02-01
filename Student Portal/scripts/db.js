/**
 * Mock Database & Service Layer
 * Using localStorage as a "Local Database"
 */

const DB = {
    // Initial Seed Data
    seed: {
        students: [
            { id: 's1', name: 'John Doe', email: 'john@college.edu', attendance: '92%', courses: 5, gpa: 3.8 },
            { id: 's2', name: 'Jane Smith', email: 'jane@college.edu', attendance: '88%', courses: 6, gpa: 3.9 }
        ],
        notices: [
            { id: 1, title: 'Mid-term Exams', content: 'Exams start from next Monday.', date: '2026-02-15', category: 'Academic' },
            { id: 2, title: 'Fee Deadline', content: 'Last date to pay sem fees is Friday.', date: '2026-02-05', category: 'Finance' }
        ],
        assignments: [
            { id: 1, title: 'Database Design', subject: 'CS201', dueDate: '2026-02-10', status: 'Pending' },
            { id: 2, title: 'Algorithm Analysis', subject: 'CS302', dueDate: '2026-02-08', status: 'Submitted' }
        ]
    },

    init() {
        if (!localStorage.getItem('edu_db_initialized')) {
            localStorage.setItem('notices', JSON.stringify(this.seed.notices));
            localStorage.setItem('assignments', JSON.stringify(this.seed.assignments));
            localStorage.setItem('edu_db_initialized', 'true');
        }
    },

    getNotices() {
        return JSON.parse(localStorage.getItem('notices') || '[]');
    },

    getAssignments() {
        return JSON.parse(localStorage.getItem('assignments') || '[]');
    },

    addNotice(notice) {
        const notices = this.getNotices();
        notices.unshift({ id: Date.now(), ...notice });
        localStorage.setItem('notices', JSON.stringify(notices));
    }
};

DB.init();
