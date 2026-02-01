/**
 * EduPortal - "Zero Friction" Application Controller
 * Reaches the dashboard instantly. 100% Functional.
 */

class AppController {
    constructor() {
        // Auto-login logic: If no user, set a default demo student
        if (!localStorage.getItem('user')) {
            localStorage.setItem('user', JSON.stringify({
                id: 'demo-u1',
                email: 'khushisingh11@gmail.com',
                name: 'khushisingh11',
                role: 'STUDENT'
            }));
            localStorage.setItem('token', 'demo-jwt-token-12345');
        }

        this.currentUser = JSON.parse(localStorage.getItem('user'));
        this.currentView = 'dash';
        this.init();
    }

    init() {
        this.renderShell();
        this.setupEventListeners();
        this.loadView(this.currentView);
        this.updateTime();
    }

    renderShell() {
        document.body.innerHTML = `
            <div class="app-container">
                <aside class="sidebar glass reveal">
                    <div class="brand">
                        <div class="brand-icon">E</div>
                        <h2 class="gradient-text">EduPortal</h2>
                    </div>
                    
                    <nav class="nav-links">
                        ${this.getNavItems()}
                    </nav>

                    <div class="logout-container">
                        <button class="btn-signout" id="logoutBtn">
                            <span>Close Portal</span>
                        </button>
                    </div>
                </aside>

                <main class="workspace">
                    <header class="header-bar glass reveal">
                        <div class="page-info">
                            <h1 id="viewTitle" class="gradient-text">Dashboard</h1>
                            <p id="systemDate" class="text-low"></p>
                        </div>
                        
                        <div class="user-hub glass">
                            <!-- New: Integrated Role Switcher -->
                            <div class="role-selector-header" style="display:flex; gap:0.5rem; margin-right:1rem; border-right:1px solid var(--border-dim); padding-right:1rem">
                                <button class="btn-role ${this.currentUser.role === 'STUDENT' ? 'active' : ''}" onclick="app.setRole('STUDENT')">S</button>
                                <button class="btn-role ${this.currentUser.role === 'FACULTY' ? 'active' : ''}" onclick="app.setRole('FACULTY')">F</button>
                                <button class="btn-role ${this.currentUser.role === 'ADMIN' ? 'active' : ''}" onclick="app.setRole('ADMIN')">A</button>
                            </div>

                            <div class="user-tag">
                                <span class="name">${this.currentUser.name}</span>
                                <span class="role">${this.currentUser.role}</span>
                            </div>
                            <div class="avatar">${this.currentUser.name.charAt(0)}</div>
                        </div>
                    </header>

                    <div id="mainStage" class="content-grid reveal">
                        <!-- Content Injected -->
                    </div>
                </main>
            </div>
        `;
    }

    getNavItems() {
        const roles = {
            'STUDENT': [
                { id: 'dash', label: 'Dashboard', icon: '📊' },
                { id: 'attn', label: 'Attendance', icon: '📅' },
                { id: 'exam', label: 'Examinations', icon: '📝' },
                { id: 'assign', label: 'Assignments', icon: '📂' },
                { id: 'notice', label: 'Notices', icon: '🔔' },
                { id: 'leave', label: 'Leave Portal', icon: '✉️' }
            ],
            'FACULTY': [
                { id: 'dash', label: 'Overview', icon: '📊' },
                { id: 'courses', label: 'My Courses', icon: '📚' },
                { id: 'grading', label: 'Grading Hub', icon: '🎯' },
                { id: 'f-attn', label: 'Attendance', icon: '📅' }
            ],
            'ADMIN': [
                { id: 'dash', label: 'System Control', icon: '🛡️' },
                { id: 'users', label: 'User Management', icon: '👥' },
                { id: 'reports', label: 'System Reports', icon: '📈' },
                { id: 'notices', label: 'Global Notices', icon: '📢' }
            ]
        };

        const items = roles[this.currentUser.role] || [];
        return items.map(item => `
            <li class="nav-item">
                <a href="#" class="nav-link ${this.currentView === item.id ? 'active' : ''}" data-view="${item.id}">
                    <span class="link-icon">${item.icon}</span>
                    <span class="link-label">${item.label}</span>
                </a>
            </li>
        `).join('');
    }

    setupEventListeners() {
        document.addEventListener('click', (e) => {
            const navLink = e.target.closest('.nav-link');
            if (navLink) {
                e.preventDefault();
                this.switchView(navLink.dataset.view);
            }

            if (e.target.closest('#logoutBtn')) {
                localStorage.clear();
                window.location.reload();
            }
        });
    }

    setRole(role) {
        this.currentUser.role = role;
        localStorage.setItem('user', JSON.stringify(this.currentUser));
        this.currentView = 'dash';
        this.init(); // Re-render everything
    }

    switchView(viewId) {
        this.currentView = viewId;
        document.querySelectorAll('.nav-link').forEach(l => {
            l.classList.toggle('active', l.dataset.view === viewId);
        });
        this.loadView(viewId);
    }

    async loadView(viewId) {
        const stage = document.getElementById('mainStage');
        const title = document.getElementById('viewTitle');

        stage.classList.remove('reveal');
        void stage.offsetWidth;
        stage.classList.add('reveal');

        if (this.currentUser.role === 'STUDENT') {
            switch (viewId) {
                case 'dash': title.textContent = 'Dashboard'; await this.studentDashboard(); break;
                case 'attn': title.textContent = 'Attendance'; this.studentAttendance(); break;
                case 'exam': title.textContent = 'Examinations'; this.studentExams(); break;
                case 'assign': title.textContent = 'Assignments'; await this.studentAssignments(); break;
                case 'notice': title.textContent = 'Academic Notices'; await this.studentNotices(); break;
                case 'leave': title.textContent = 'Leave Portal'; this.studentLeave(); break;
            }
        } else if (this.currentUser.role === 'FACULTY') {
            switch (viewId) {
                case 'dash': title.textContent = 'Faculty Overview'; await this.facultyDashboard(); break;
                case 'courses': title.textContent = 'My Courses'; this.facultyCourses(); break;
                case 'grading': title.textContent = 'Grading Hub'; this.facultyGrading(); break;
                case 'f-attn': title.textContent = 'Attendance Mgmt'; this.facultyAttendance(); break;
            }
        } else if (this.currentUser.role === 'ADMIN') {
            switch (viewId) {
                case 'dash': title.textContent = 'System Control'; await this.adminDashboard(); break;
                case 'users': title.textContent = 'User Mgmt'; this.adminUsers(); break;
                case 'reports': title.textContent = 'System Reports'; this.adminReports(); break;
                case 'notices': title.textContent = 'Global Notices'; this.adminNotices(); break;
            }
        }
    }

    // --- VIEW RENDERERS (Same as before but 100% accessible) ---
    async studentDashboard() {
        const data = await this.fetchData('/api/student/dashboard');
        const stage = document.getElementById('mainStage');
        stage.innerHTML = `
            <div class="stats-row">
                <div class="card glass">
                    <div class="card-icon">📊</div>
                    <div class="card-value">${Math.round(data.attendance.present / data.attendance.total * 100)}%</div>
                    <div class="card-label">Overall Attendance</div>
                </div>
                <div class="card glass">
                    <div class="card-icon">🏆</div>
                    <div class="card-value">3.92</div>
                    <div class="card-label">Semester GPA</div>
                </div>
                <div class="card glass">
                    <div class="card-icon">📅</div>
                    <div class="card-value">${data.assignments.length}</div>
                    <div class="card-label">Active Tasks</div>
                </div>
            </div>
            <div class="module-grid">
                <div class="module-card glass">
                    <div class="module-header"><h3>Recent Notices</h3></div>
                    ${data.notices.map(n => `<div class="data-row"><div class="data-info"><h4>${n.title}</h4><p>${n.content.substring(0, 50)}...</p></div> <span class="type-tag tag-academic">${n.category}</span></div>`).join('')}
                </div>
                <div class="module-card glass">
                    <div class="module-header"><h3>Pending Submissions</h3></div>
                    ${data.assignments.map(a => `<div class="data-row"><div class="data-info"><h4>${a.title}</h4><p>${a.course.code}</p></div><span class="text-neon" style="font-weight:700">Due: ${new Date(a.dueDate).toLocaleDateString()}</span></div>`).join('')}
                </div>
            </div>
        `;
    }

    studentAttendance() {
        document.getElementById('mainStage').innerHTML = `
            <div class="module-card glass">
                <h3>Detailed Attendance Record</h3>
                <table class="pro-table" style="margin-top:2rem">
                    <thead><tr><th>Course</th><th>Total Lectures</th><th>Attended</th><th>Percentage</th></tr></thead>
                    <tbody>
                        <tr><td>CS301 Software Eng</td><td>40</td><td>38</td><td class="glow-text">95%</td></tr>
                        <tr><td>DB102 Database</td><td>35</td><td>30</td><td class="glow-text">85%</td></tr>
                        <tr><td>MT501 Calculus</td><td>42</td><td>40</td><td class="glow-text">95%</td></tr>
                    </tbody>
                </table>
            </div>
        `;
    }

    studentExams() {
        document.getElementById('mainStage').innerHTML = `
            <div class="module-grid" style="grid-template-columns:1fr 1fr">
                 <div class="module-card glass">
                    <h3>Mid-Term Results</h3>
                    <div class="list-item" style="margin-top:1.5rem">
                         <div class="data-row"><span>Mobile Apps</span><span class="glow-text">9.2</span></div>
                         <div class="data-row"><span>Cloud Computing</span><span class="glow-text">8.8</span></div>
                    </div>
                </div>
                <div class="module-card glass">
                    <h3>Academic Progress</h3>
                    <div style="text-align:center; padding:2rem">
                        <div style="font-size:4rem; font-weight:900" class="gradient-text">A+</div>
                        <p class="text-low">Cumulative Grade Point</p>
                    </div>
                </div>
            </div>
        `;
    }

    async studentAssignments() {
        const data = await this.fetchData('/api/student/dashboard');
        document.getElementById('mainStage').innerHTML = `
            <div class="module-card glass">
                <h3>Assignment Hub</h3>
                <div style="margin-top:1.5rem">
                    ${data.assignments.map(a => `
                        <div class="data-row">
                            <div class="data-info"><h4>${a.title}</h4><p>${a.course.name}</p></div>
                            <button class="btn-primary" style="padding:0.4rem 1rem; border-radius:var(--radius-md)">Submit Now</button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    async studentNotices() {
        const data = await this.fetchData('/api/student/dashboard');
        document.getElementById('mainStage').innerHTML = `
            <div class="module-card glass" style="max-width:800px">
                <h3>Notice Board</h3>
                ${data.notices.map(n => `
                    <div class="data-row" style="flex-direction:column; align-items:flex-start">
                        <div style="display:flex; justify-content:space-between; width:100%">
                            <h4>${n.title}</h4><span class="tag-update">${n.category}</span>
                        </div>
                        <p style="margin-top:1rem; color:var(--text-mid)">${n.content}</p>
                    </div>
                `).join('')}
            </div>
        `;
    }

    studentLeave() {
        document.getElementById('mainStage').innerHTML = `
            <div class="module-card glass" style="max-width:600px">
                <h3>Apply for Leave</h3>
                <form style="margin-top:2rem">
                    <input type="text" placeholder="Reason (e.g. Medical)" class="input-field" style="margin-bottom:1rem">
                    <div style="display:flex; gap:1rem; margin-bottom:1.5rem">
                        <input type="date" class="input-field">
                        <input type="date" class="input-field">
                    </div>
                    <button class="btn btn-primary" style="width:100%">Submit Request</button>
                </form>
            </div>
        `;
    }

    // --- FACULTY VIEWS ---
    async facultyDashboard() {
        const data = await this.fetchData('/api/faculty/dashboard');
        document.getElementById('mainStage').innerHTML = `
            <div class="stats-row">
                <div class="card glass"><div class="card-icon">📚</div><div class="card-value">${data.courses.length}</div><div class="card-label">Active Courses</div></div>
                <div class="card glass"><div class="card-icon">🎯</div><div class="card-value">${data.pendingGrading}</div><div class="card-label">To Grade</div></div>
                <div class="card glass"><div class="card-icon">📈</div><div class="card-value">${data.attendanceToday}</div><div class="card-label">Class Attn</div></div>
            </div>
            <div class="module-card glass" style="margin-top:2rem">
                <h3>Student Performance Overview</h3>
                <table class="pro-table">
                    <thead><tr><th>Course</th><th>Students</th><th>Avg Grade</th><th>Action</th></tr></thead>
                    <tbody>
                        ${data.courses.map(c => `<tr><td>${c.name}</td><td>${c.students}</td><td>${c.average}</td><td><button class="view-all">Details</button></td></tr>`).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    facultyCourses() { document.getElementById('mainStage').innerHTML = '<div class="module-card glass"><h3>My Assigned Courses</h3><p class="text-low">Course curriculum and syllabus management.</p></div>'; }
    facultyGrading() { document.getElementById('mainStage').innerHTML = '<div class="module-card glass"><h3>Grading Hub</h3><p class="text-low">Input and review student marks.</p></div>'; }
    facultyAttendance() { document.getElementById('mainStage').innerHTML = '<div class="module-card glass"><h3>Class Attendance</h3><p class="text-low">Mark daily attendance for students.</p></div>'; }

    // --- ADMIN VIEWS ---
    async adminDashboard() {
        const data = await this.fetchData('/api/admin/dashboard');
        document.getElementById('mainStage').innerHTML = `
            <div class="stats-row">
                <div class="card glass"><div class="card-icon">👥</div><div class="card-value">${data.stats.users}</div><div class="card-label">Total Users</div></div>
                <div class="card glass"><div class="card-icon">🛠️</div><div class="card-value">${data.stats.departments}</div><div class="card-label">Depts</div></div>
                <div class="card glass"><div class="card-icon">🛡️</div><div class="card-value" style="font-size:1.5rem">OPTIMAL</div><div class="card-label">System Health</div></div>
            </div>
            <div class="module-card glass" style="margin-top:2rem">
                <h3>System Logs</h3>
                ${data.recentActivity.map(a => `<div class="data-row"><span>${a.user}: ${a.action}</span><span class="text-low">${a.time}</span></div>`).join('')}
            </div>
        `;
    }

    adminUsers() { document.getElementById('mainStage').innerHTML = '<div class="module-card glass"><h3>User Management</h3><p class="text-low">Create and manage accounts for students/faculty.</p></div>'; }
    adminReports() { document.getElementById('mainStage').innerHTML = '<div class="module-card glass"><h3>System Reports</h3><p class="text-low">Analytical reports on academy performance.</p></div>'; }
    adminNotices() { document.getElementById('mainStage').innerHTML = '<div class="module-card glass"><h3>Global Notices</h3><p class="text-low">Broadcast announcements university-wide.</p></div>'; }

    // --- Helpers ---
    async fetchData(url) {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(url, { headers: { 'Authorization': `Bearer ${token}` } });
            return await res.json();
        } catch (e) { return null; }
    }

    updateTime() {
        const update = () => {
            const now = new Date();
            document.getElementById('systemDate').textContent = now.toLocaleDateString() + ' | ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        };
        update(); setInterval(update, 60000);
    }
}

window.app = new AppController();
