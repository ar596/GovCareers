document.addEventListener('DOMContentLoaded', () => {
    
    // --- LOGIN FORM BEHAVIOR ---
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const identifier = document.getElementById('identifier').value.trim();
            const password = document.getElementById('password').value;
            const role = document.getElementById('role').value; 
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            
            if(!identifier || !password) {
                showAlert('loginAlert', 'Please enter all required fields.', 'error');
                return;
            }

            submitBtn.disabled = true;
            submitBtn.textContent = 'Authenticating Securely...';

            // Route mapping matches the Spring Boot Controller exactly
            let endpoint = role === 'ADMIN' ? '/auth/login/admin' : '/auth/login/user';

            const response = await api.post(endpoint, { identifier, password });

            if (response.ok && response.data.success) {
                // Safely cache data into localStorage natively within the HTML browser
                localStorage.setItem('userId', response.data.userId);
                localStorage.setItem('userRole', response.data.role);
                localStorage.setItem('userEmail', response.data.email);
                
                // Also set admin-specific keys if this is an administrator
                const isAdmin = response.data.role === 'ADMIN' || response.data.role === 'SUPER_ADMIN' || response.data.role === 'JOB_POSTER';
                
                if (isAdmin) {
                    localStorage.setItem('adminId', response.data.userId);
                    localStorage.setItem('adminRole', response.data.role);
                }
                
                showAlert('loginAlert', 'Authentication Confirmed. Loading UI...', 'success');
                setTimeout(() => {
                    if (isAdmin) {
                        window.location.href = 'admin/admin-dashboard.html';
                    } else {
                        window.location.href = 'user-dashboard.html';
                    }
                }, 1000);
            } else {
                showAlert('loginAlert', response.data.message || 'Verification Failed. Try Again.', 'error');
                submitBtn.disabled = false;
                submitBtn.textContent = 'Sign In to Portal';
            }
        });
    }

    // --- REGISTRATION FORM BEHAVIOR ---
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            // Dom Element Extraction
            const firstName = document.getElementById('firstName').value.trim();
            const lastName = document.getElementById('lastName').value.trim();
            const email = document.getElementById('email').value.trim();
            const mobile = document.getElementById('mobile').value.trim();
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if(password !== confirmPassword) {
                showAlert('registerAlert', 'Passwords do not match.', 'error');
                return;
            }

            const submitBtn = registerForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.textContent = 'Registering Profile...';

            const payload = { firstName, lastName, email, mobile, password };
            const response = await api.post('/auth/register', payload);

            if (response.ok && response.data.success) {
                showAlert('registerAlert', 'Registration Processed Successfully! Redirecting to Sign-In...', 'success');
                registerForm.reset();
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
            } else {
                showAlert('registerAlert', response.data.message || 'Registration Action Overridden.', 'error');
                submitBtn.disabled = false;
                submitBtn.textContent = 'Create Citizen Account';
            }
        });
    }
});

// Clean frontend display function for error handling blocks
function showAlert(elementId, message, type) {
    const alertBox = document.getElementById(elementId);
    if(alertBox) {
        alertBox.textContent = message;
        alertBox.className = `alert ${type}`;
        alertBox.style.display = 'block';
    }
}
