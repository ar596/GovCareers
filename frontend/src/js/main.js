document.addEventListener('DOMContentLoaded', () => {
    
    // Evaluate stored authorization limits over LocalStorage DOM properties
    const currentUserId = localStorage.getItem('userId');
    const role = localStorage.getItem('userRole');
    
    const navLinks = document.querySelector('.nav-links');
    
    // Automatically replaces the navigation bar if the user previously logged in
    if (currentUserId && navLinks) {
        navLinks.innerHTML = `
            <li><a href="src/pages/dashboard.html">Access Dashboard</a></li>
            <li><a href="#" id="logoutBtn">Secure Logout</a></li>
        `;
        
        document.getElementById('logoutBtn').addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.clear();
            // Automatically roots user back to Index cleanly whether they are in /pages/ or /root/
            window.location.href = window.location.pathname.includes('index.html') ? 'index.html' : '../../index.html';
        });
    }
});
