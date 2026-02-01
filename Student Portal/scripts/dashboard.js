/**
 * Dashboard Controller
 */

document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('user'));

    if (!user) {
        window.location.href = 'index.html';
        return;
    }

    // Initialize Icons
    lucide.createIcons();

    // Setup Header Information
    const now = new Date();
    document.getElementById('currentDate').innerText = now.toLocaleDateString('en-US', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    document.getElementById('userNameDisplay').innerText = user.email.split('@')[0];
    document.getElementById('userRoleDisplay').innerText = user.role;
    document.getElementById('userInitial').innerText = user.email[0].toUpperCase();
    document.getElementById('greeting').innerText = `Welcome back, ${user.email.split('@')[0]}!`;

    renderNavigation(user.role);
    renderDashboardContent(user.role);

    // Logout Handler
    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('user');
        window.location.href = 'index.html';
    });

    // Theme Toggle (Simple)
    document.getElementById('themeToggle').addEventListener('click', () => {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
        const icon = isDark ? 'moon' : 'sun';
        document.getElementById('themeToggle').innerHTML = `<i data-lucide="${icon}"></i>`;
        lucide.createIcons();
    });
});

function renderNavigation(role) {
    const nav = document.getElementById('navLinks');
    const commonLinks = [
        { name: 'Dashboard', icon: 'layout-dashboard', active: true },
        { name: 'Notices', icon: 'megaphone' }
    ];

    const roleLinks = {
        student: [
            { name: 'Timetable', icon: 'calendar' },
            { name: 'Attendance', icon: 'user-check' },
            { name: 'Marks', icon: 'file-text' },
            { name: 'Assignments', icon: 'book-open' },
            { name: 'Study Material', icon: 'download' },
            { name: 'Leave Application', icon: 'mail' }
        ],
        faculty: [
            { name: 'My Classes', icon: 'users' },
            { name: 'Upload Marks', icon: 'upload' },
            { name: 'Post Notice', icon: 'plus-circle' },
            { name: 'Queries', icon: 'help-circle' }
        ],
        admin: [
            { name: 'Manage Users', icon: 'user-cog' },
            { name: 'Leave Requests', icon: 'check-square' },
            { name: 'System Usage', icon: 'bar-chart' }
        ]
    };

    const links = [...commonLinks, ...(roleLinks[role] || [])];

    nav.innerHTML = links.map(link => `
        <li>
            <a href="#" class="${link.active ? 'active' : ''}">
                <i data-lucide="${link.icon}"></i>
                <span>${link.name}</span>
            </a>
        </li>
    `).join('');

    lucide.createIcons();
}

function renderDashboardContent(role) {
    const container = document.getElementById('dashboardContent');

    if (role === 'student') {
        container.innerHTML = `
            <div class="stat-card animate-fade-in">
                <div class="stat-header">
                    <div class="stat-icon"><i data-lucide="user-check"></i></div>
                    <span class="badge badge-success">On Track</span>
                </div>
                <div class="stat-value">92%</div>
                <div class="stat-label">Overall Attendance</div>
            </div>
            <div class="stat-card animate-fade-in" style="animation-delay: 0.1s">
                <div class="stat-header">
                    <div class="stat-icon"><i data-lucide="book-open"></i></div>
                    <span class="badge badge-primary">6 Active</span>
                </div>
                <div class="stat-value">6</div>
                <div class="stat-label">Courses Enrolled</div>
            </div>
            <div class="stat-card animate-fade-in" style="animation-delay: 0.2s">
                <div class="stat-header">
                    <div class="stat-icon"><i data-lucide="award"></i></div>
                    <span class="badge badge-warning">Top 5%</span>
                </div>
                <div class="stat-value">3.85</div>
                <div class="stat-label">Current GPA</div>
            </div>
            
            <div class="feature-section col-span-full">
                <div class="section-card glass-panel">
                    <div class="card-header">
                        <h3><i data-lucide="megaphone"></i> Recent Notices</h3>
                    </div>
                    <div id="noticeList" class="data-list">
                        <!-- Notices will be here -->
                    </div>
                </div>

                <div class="section-card glass-panel">
                    <div class="card-header">
                        <h3><i data-lucide="book-open"></i> Pending Assignments</h3>
                        <button class="btn-text">View All</button>
                    </div>
                    <div id="assignmentList" class="data-list">
                        <!-- Assignments will be here -->
                    </div>
                </div>
            </div>
        `;

        displayNotices();
        displayAssignments();
    } else if (role === 'faculty') {
        container.innerHTML = `
            <div class="stat-card animate-fade-in">
                <div class="stat-header">
                    <div class="stat-icon"><i data-lucide="users"></i></div>
                </div>
                <div class="stat-value">124</div>
                <div class="stat-label">Total Students</div>
            </div>
            <div class="stat-card animate-fade-in" style="animation-delay: 0.1s">
                <div class="stat-header">
                    <div class="stat-icon"><i data-lucide="clock"></i></div>
                </div>
                <div class="stat-value">12</div>
                <div class="stat-label">Hours Taught / Week</div>
            </div>
            
            <div class="action-card glass-panel col-span-full mt-4">
                <h3>Quick Actions</h3>
                <div class="action-grid">
                    <button class="btn-action"><i data-lucide="plus-circle"></i> Upload Marks</button>
                    <button class="btn-action"><i data-lucide="file-up"></i> Upload Notes</button>
                    <button class="btn-action"><i data-lucide="send"></i> Post Announcement</button>
                </div>
            </div>
        `;
    } else if (role === 'admin') {
        container.innerHTML = `
             <div class="stat-card animate-fade-in">
                <div class="stat-header">
                    <div class="stat-icon"><i data-lucide="shield-check"></i></div>
                </div>
                <div class="stat-value">Active</div>
                <div class="stat-label">System Status</div>
            </div>
            <div class="stat-card animate-fade-in" style="animation-delay: 0.1s">
                <div class="stat-header">
                    <div class="stat-icon"><i data-lucide="mail"></i></div>
                </div>
                <div class="stat-value">5</div>
                <div class="stat-label">Pending Leave Requests</div>
            </div>

            <div class="glass-panel p-6 col-span-full mt-4">
                <h3>System Management</h3>
                <div class="admin-grid">
                    <div class="admin-item"><i data-lucide="user-plus"></i> Add User</div>
                    <div class="admin-item"><i data-lucide="settings"></i> System Config</div>
                    <div class="admin-item"><i data-lucide="database"></i> DB Backup</div>
                </div>
            </div>
        `;
    }

    lucide.createIcons();
}

function displayNotices() {
    const noticeList = document.getElementById('noticeList');
    const notices = DB.getNotices();

    if (noticeList) {
        noticeList.innerHTML = notices.map(notice => `
            <div class="list-item">
                <div class="list-item-main">
                    <span class="item-title">${notice.title}</span>
                    <span class="item-meta">${notice.date} • ${notice.category}</span>
                </div>
                <p class="item-desc">${notice.content}</p>
            </div>
        `).join('');
    }
}

function displayAssignments() {
    const assignmentList = document.getElementById('assignmentList');
    const assignments = DB.getAssignments();

    if (assignmentList) {
        assignmentList.innerHTML = assignments.map(asm => `
            <div class="list-item">
                <div class="flex items-center justify-between w-full">
                    <div class="list-item-main">
                        <span class="item-title">${asm.title}</span>
                        <span class="item-meta">${asm.subject} • Due: ${asm.dueDate}</span>
                    </div>
                    <span class="status-pill ${asm.status.toLowerCase()}">${asm.status}</span>
                </div>
            </div>
        `).join('');
    }
}
