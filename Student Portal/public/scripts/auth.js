/**
 * World-Class Auth Service
 * Perfectly matched to the new EduPortal UI
 */
const auth = {
    async login(email, password, role) {
        console.log(`Authenticating ${email} as ${role}...`);

        // Show loading state on the button if possible
        const btn = document.querySelector('.btn-primary');
        const originalText = btn.innerHTML;
        btn.innerHTML = 'Verifying...';
        btn.disabled = true;

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, role })
            });

            const data = await response.json();

            if (response.ok) {
                // Store Auth Data
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));

                btn.innerHTML = 'Access Granted!';
                btn.style.background = 'var(--success)';

                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 800);
            } else {
                alert(data.message || 'Login failed. Please check your credentials.');
                btn.innerHTML = originalText;
                btn.disabled = false;
            }
        } catch (err) {
            console.error('Auth Error:', err);
            alert('Connection error. Please ensure the server is running.');
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    },

    logout() {
        localStorage.clear();
        window.location.href = 'index.html';
    },

    check() {
        if (!localStorage.getItem('token') && !window.location.pathname.includes('index.html')) {
            window.location.href = 'index.html';
        }
    }
};

// Expose to window for the inline form handler
window.auth = auth;
auth.check();
