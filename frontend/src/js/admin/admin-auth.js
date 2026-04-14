document.addEventListener('DOMContentLoaded', () => {
    
    // Completely isolated Login Logic execution preventing generalized User overlaps perfectly
    const loginForm = document.getElementById('adminLoginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const identifier = document.getElementById('identifier').value.trim();
            const password = document.getElementById('password').value;
            const submitBtn = loginForm.querySelector('button[type="submit"]');

            submitBtn.disabled = true;
            submitBtn.textContent = 'Transmitting Encryption Array...';

            try {
                // Map seamlessly strictly towards the specific Admin endpoint
                const response = await fetch('http://localhost:8080/api/auth/login/admin', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ identifier, password })
                });
                
                const data = await response.json();

                if (response.ok && data.success) {
                    localStorage.setItem('adminId', data.userId);
                    localStorage.setItem('adminRole', data.role); // Server responds with ADMIN
                    
                    window.location.href = 'admin-dashboard.html';
                } else {
                    const errorBox = document.getElementById('loginAlert');
                    errorBox.style.display = 'block';
                    errorBox.className = 'alert error';
                    errorBox.textContent = data.message || "State Gateway Recognition Failed.";
                }
            } catch (err) {
                console.error("Link Terminated.", err);
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Execute Authentication';
            }
        });
    }
});
