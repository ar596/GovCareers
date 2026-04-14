document.addEventListener('DOMContentLoaded', async () => {
    
    // --- 1. Security Authorization Gate ---
    const userId = localStorage.getItem('userId');
    const role = localStorage.getItem('userRole');
    
    // Safety redirection checking explicitly if backend dropped token or wrong clearance level applied
    if (!userId || role !== 'USER') {
        window.location.href = 'login.html';
        return;
    }

    // Bind Logout Logic directly mapped without requiring external dependencies
    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.clear();
        window.location.href = '../../index.html';
    });

    // --- 2. Sequential Dashboard Bootstrap Array ---
    await loadUserProfile(userId);
    await loadDashboardStats(userId);
    await loadMatchedJobs(userId);
});

// Custom Isolated API GET Wrapper for Dashboard Operations safely managing REST endpoints
async function fetchDashboardApi(endpoint) {
    try {
        const response = await fetch(`http://localhost:8080/api${endpoint}`);
        const data = await response.json();
        return { ok: response.ok, status: response.status, data: data };
    } catch(err) {
        console.error("Dashboard Service Mapping Disconnected", err);
        return { ok: false, data: null };
    }
}

// Loads Profile Native properties asynchronously
async function loadUserProfile(userId) {
    const res = await fetchDashboardApi(`/users/${userId}`);
    if (res.ok && res.data) {
        const user = res.data;
        document.getElementById('navUserName').textContent = `${user.firstName} ${user.lastName}`;
        const locSpan = document.getElementById('navUserLocation');
        locSpan.textContent = user.district ? `📍 ${user.district}` : "📍 All Districts";
        locSpan.title = user.district ? user.district : "Default viewing mode";
        document.getElementById('welcomeText').textContent = `Welcome back, ${user.firstName}!`;

        // Interactive Structural Profile Completion mapping directly translating native parameters visually
        const progressFill = document.getElementById('profileProgress');
        const progressText = document.getElementById('profileStatusText');

        if(user.district) {
            progressFill.style.width = '100%';
            progressFill.style.backgroundColor = 'var(--secondary-color)';
            progressText.textContent = `100% Verified Profile - Tuned to District: ${user.district}`;
        } else {
            progressFill.style.width = '60%';
            progressFill.style.backgroundColor = 'orange'; // Warning Aesthetic
            progressText.innerHTML = `60% Active - <a href="profile.html" style="color:var(--primary-color);">Attach your geographic district</a> to boost matching!`;
        }
    }
}

// Executes mathematical counts rendering them elegantly through an animation stream
async function loadDashboardStats(userId) {
    const res = await fetchDashboardApi(`/users/${userId}/dashboard-summary`);
    if(res.ok && res.data) {
        const stats = res.data;
        
        // Render native integers scaling directly on the client rather than server overhead
        animateCountUp('statAvailable', stats.totalJobsAvailable);
        animateCountUp('statApplied', stats.totalJobsApplied);
        animateCountUp('statShortlisted', stats.shortlistedJobs);
        animateCountUp('statPending', stats.pendingJobs);
    }
}

// Safely creates elements on the fly interpreting database lists logically
async function loadMatchedJobs(userId) {
    const listContainer = document.getElementById('recommendedJobsList');
    const res = await fetchDashboardApi(`/jobs/matched/${userId}`);
    
    listContainer.innerHTML = ''; // Wipe loading interface

    if(res.ok && res.data && res.data.length > 0) {
        // Isolate the top recommended 3 arrays preserving DOM scaling speed
        const topJobs = res.data.slice(0, 3);
        
        topJobs.forEach(job => {
            const el = document.createElement('div');
            el.className = 'job-item';
            
            // Standardizes potential null variables returning logical defaults natively
            const safeDistrict = job.district ? job.district : 'Any Jurisdiction';
            const safeDepartment = job.adminDepartment ? job.adminDepartment : 'Public Sector';

            el.innerHTML = `
                <div>
                    <h4>${job.title}</h4>
                    <p>${safeDepartment} • <strong>${safeDistrict}</strong> • ${job.employmentType.replace('_', ' ')}</p>
                </div>
                <a href="job-details.html?id=${job.id}" class="btn btn-secondary btn-sm" style="min-width:120px; font-weight:600;">View File</a>
            `;
            listContainer.appendChild(el);
        });
    } else {
        listContainer.innerHTML = '<p style="color:var(--text-secondary); margin-top:0.5rem;">No immediate matches isolated across your district parameters currently. Keep watching!</p>';
    }
}

// Client-side DOM calculation scaling natively
function animateCountUp(elementId, targetValue) {
    const elem = document.getElementById(elementId);
    let current = 0;
    // Stops incrementer from dragging out unnecessarily on large values
    const increment = Math.max(1, Math.floor(targetValue / 20)); 
    
    const interval = setInterval(() => {
        if(current >= targetValue) {
            elem.textContent = targetValue;
            clearInterval(interval);
        } else {
            current += increment;
            elem.textContent = current;
        }
    }, 45); // Adjust UI render speeds universally here
}
