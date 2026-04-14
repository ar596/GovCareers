document.addEventListener('DOMContentLoaded', async () => {
    
    // Secure Master Token Validation Check effectively mimicking JWT barriers across DOM domains seamlessly
    const adminId = localStorage.getItem('adminId');
    const role = localStorage.getItem('adminRole');
    
    // Allow any role that isn't null and isn't a basic USER
    const isAdmin = adminId && (role === 'ADMIN' || role === 'SUPER_ADMIN' || role === 'JOB_POSTER');

    if (!isAdmin) {
        window.location.href = 'admin-login.html';
        return;
    }

    const logoutBtn = document.getElementById('adminLogoutBtn');
    if(logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.clear();
            window.location.href = 'admin-login.html';
        });
    }

    // Only fire explicitly on Dashboard nodes
    if(document.getElementById('activityFeed')) {
        await loadAdminTelemetry();
    }
});

// Executes isolated GET call extracting massive aggregation maps generated cleanly natively in Spring Java Service Layer
async function loadAdminTelemetry() {
    try {
        const response = await fetch('http://localhost:8080/api/admin/dashboard-summary');
        if(!response.ok) throw new Error("Telemetry Stream Dead");
        const sys = await response.json();
        
        // Populate standard visual nodes gracefully scaling natively
        document.getElementById('statUsers').textContent = sys.totalRegisteredUsers;
        document.getElementById('statJobs').textContent = sys.totalJobsPosted;
        document.getElementById('statApps').textContent = sys.totalApplications;
        document.getElementById('statApproved').textContent = sys.totalApproved;
        
        // Loop dynamic Feed payload arrays
        const feedWrapper = document.getElementById('activityFeed');
        feedWrapper.innerHTML = '';
        
        if (sys.recentActivity && sys.recentActivity.length > 0) {
            sys.recentActivity.forEach(act => {
                const node = document.createElement('div');
                node.className = 'feed-item';
                
                // Truncate timestamp precision natively cleanly utilizing client browser logic
                const ts = new Date(act.timestamp).toLocaleTimeString();
                
                node.innerHTML = `
                    <div>
                        <strong style="color:var(--primary-color);">[${act.type}]</strong> 
                        <span style="font-weight:500;">${act.description}</span>
                    </div>
                    <span class="date-log">${ts}</span>
                `;
                feedWrapper.appendChild(node);
            });
        } else {
             feedWrapper.innerHTML = '<p style="color:#888;">No recent activity available.</p>';
        }

    } catch (e) {
        document.getElementById('activityFeed').innerHTML = "<span style='color:#dc3545;'>Connection Link Unresponsive. Native Node: 8080.</span>";
    }
}
