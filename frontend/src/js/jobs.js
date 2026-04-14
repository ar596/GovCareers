document.addEventListener('DOMContentLoaded', async () => {
    
    // Safety check mirroring the authorization native logic perfectly
    const userId = localStorage.getItem('userId');
    if (!userId || localStorage.getItem('userRole') !== 'USER') {
        window.location.href = 'login.html';
        return;
    }

    // Safely execute logic without hard JS conflicts
    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.clear();
        window.location.href = '../../index.html';
    });

    // Populate interface aesthetics mapping specifically via backend configurations
    initUserData(userId);

    // Initial Database Parse operation explicitly loading all jobs initially
    await fetchAndRenderJobs();

    // Dynamically captures Native DOM Forms directly matching our Spring URL configuration
    document.getElementById('filterForm').addEventListener('submit', async (e) => {
        e.preventDefault(); // Pause rigid HTML submit
        const district = document.getElementById('district').value.trim();
        const employmentType = document.getElementById('employmentType').value;
        const skill = document.getElementById('skill').value.trim();
        
        await fetchAndRenderJobs(district, employmentType, skill);
    });

    document.getElementById('clearFiltersBtn').addEventListener('click', async () => {
        document.getElementById('filterForm').reset();
        await fetchAndRenderJobs(); // Restore to general matrix
    });
});

// Profile Banner Integrator
async function initUserData(userId) {
    try {
        const res = await fetch(`http://localhost:8080/api/users/${userId}`);
        const user = await res.json();
        document.getElementById('navUserName').textContent = `${user.firstName} ${user.lastName}`;
    } catch(err) { console.error("Identity Fetch Aborted", err); }
}

// Global Core Algorithm communicating exclusively with the sophisticated Spring RequestParam setup
async function fetchAndRenderJobs(district = "", emplyType = "", skill = "") {
    const listContainer = document.getElementById('jobsList');
    listContainer.innerHTML = '<p style="color:var(--text-secondary); font-weight:500;">Validating native DB criteria...</p>';
    
    try {
        let url = 'http://localhost:8080/api/jobs';
        
        // Maps parameters elegantly using internal ECMA URL tools seamlessly isolating variables
        let params = new URLSearchParams();
        if(district) params.append('district', district);
        if(emplyType) params.append('employmentType', emplyType);
        if(skill) params.append('skill', skill);
        
        if (params.toString()) {
            url = `http://localhost:8080/api/jobs/filter?${params.toString()}`;
        }

        const res = await fetch(url);
        if (!res.ok) throw new Error('Data Port Integration Blocked');
        const jobs = await res.json();
        
        listContainer.innerHTML = ''; // Wipe load interface actively

        if(jobs.length === 0) {
            listContainer.innerHTML = '<p style="font-weight:500; font-size:1.1rem;">No valid constraints matched locally. Alter parameters.</p>';
            return;
        }

        // DOM Iteration logic converting raw DB logic into dynamic DOM mapping
        jobs.forEach(job => {
            const el = document.createElement('div');
            el.className = 'job-card';
            
            // Substring extraction preventing CSS layout disruption globally
            const descSnip = job.description.length > 120 ? job.description.substring(0, 120) + '...' : job.description;
            const cleanDistrict = job.district ? job.district : 'Any Jurisdiction';
            
            el.innerHTML = `
                <h4 class="job-title">${job.title}</h4>
                <div class="job-department">${job.adminDepartment || 'Government Sector'}</div>
                <div class="job-tags">
                    <span class="tag" style="background:#e8f5e9; color:#2e7d32;">${cleanDistrict}</span>
                    <span class="tag">${job.employmentType.replace('_', ' ')}</span>
                    ${job.skill ? `<span class="tag" style="background:var(--primary-color); color:white;">${job.skill}</span>` : ''}
                </div>
                <p class="job-desc">${descSnip}</p>
                <div class="job-actions">
                    <a href="job-details.html?id=${job.id}" class="btn btn-secondary btn-sm" style="flex:1;">View Specification</a>
                    <a href="job-details.html?id=${job.id}#apply" class="btn btn-primary btn-sm" style="background:var(--secondary-color);">Initiate Apply</a>
                </div>
            `;
            listContainer.appendChild(el);
        });

    } catch (error) {
        console.error("Filter Pipeline Broken:", error);
        listContainer.innerHTML = '<p class="alert error" style="display:block;">Network Timeout. Ensure Spring Server executes over Port 8080.</p>';
    }
}
