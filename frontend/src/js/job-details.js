document.addEventListener('DOMContentLoaded', async () => {
    
    const userId = localStorage.getItem('userId');
    if (!userId || localStorage.getItem('userRole') !== 'USER') {
        window.location.href = 'login.html';
        return;
    }

    initUserData(userId);

    // Automatically retrieves raw ID metrics isolated through window search configurations
    const urlParams = new URLSearchParams(window.location.search);
    const jobId = urlParams.get('id');

    if (!jobId) {
        document.getElementById('jobDetailsContainer').innerHTML = "<h3 style='color:var(--error-color);'>Invalid Reference Parameter Isolated.</h3>";
        return;
    }

    // Sequentially targets explicit logic matching UUID directly to Spring configurations natively
    await loadTargetJob(jobId);

    // Integrates custom mapping payload tracking specific Application APIs globally independently
    setupApplicationSystem(userId, jobId);
    
    // Automatically executes an anchor hash jumping seamlessly over rigid CSS models manually
    if (window.location.hash === '#apply') {
        document.getElementById('applyContainer').style.display = 'block';
        setTimeout(() => {
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }, 300); // Tiny layout delay preventing scroll jump clipping
    }
});

async function initUserData(userId) {
    try {
        const res = await fetch(`http://localhost:8080/api/users/${userId}`);
        const user = await res.json();
        document.getElementById('navUserName').textContent = `${user.firstName} ${user.lastName}`;
    } catch(e) {}
}

async function loadTargetJob(jobId) {
    const container = document.getElementById('jobDetailsContainer');
    
    try {
        const response = await fetch(`http://localhost:8080/api/jobs/${jobId}`);
        if (!response.ok) {
            container.innerHTML = "<h3>Administrative Node Missing or Withdrawn</h3>";
            return;
        }
        
        const job = await response.json();
        
        container.innerHTML = `
            <div class="job-details-header">
                <h1 class="job-details-title">${job.title}</h1>
                <p style="font-size:1.15rem; color:var(--text-secondary); margin:0; font-weight:500;">${job.adminDepartment || 'Government Sector Configuration'}</p>
            </div>
            
            <h3 style="margin-bottom:1rem;">Operational Outline</h3>
            <!-- Setting whitespace gracefully leverages the raw SQL payload securely mapping natural breaks -->
            <p style="white-space: pre-wrap; margin-bottom: 2.5rem; font-size:1.05rem;">${job.description}</p>
            
            <h3 style="margin-bottom:0.8rem;">Specification Ruleset</h3>
            <div class="details-grid">
                <div><span class="j-label">Location Bounds:</span> <span class="j-val">${job.location} <br><span style="font-size:0.85rem; color:var(--primary-color);">${job.district || ''}</span></span></div>
                <div><span class="j-label">Zoning Authority:</span> <span class="j-val">${job.urbanBodyType || 'Federally Unrestricted'}</span></div>
                <div><span class="j-label">Contract Mapping:</span> <span class="j-val" style="background:#e8f5e9; color:#2e7d32; padding:0.2rem 0.6rem; border-radius:4px; font-weight:600; font-size:0.8rem;">${job.employmentType.replace('_', ' ')}</span></div>
                <div><span class="j-label">Authorized Band:</span> <span class="j-val" style="font-weight:700;">${job.salaryRange || 'Competitive Base'}</span></div>
                <div><span class="j-label">Hard Qualification:</span> <span class="j-val">${job.qualification || 'Unassigned Standard'}</span></div>
                <div><span class="j-label">Core Target Skill:</span> <span class="j-val">${job.skill || 'Fluid Match Allowed'}</span></div>
            </div>
            
            <div style="margin-top: 3rem;">
                <button id="showApplyFormBtn" class="btn btn-primary" style="background:var(--secondary-color); font-size:1.1rem; padding: 1rem 2rem; box-shadow:var(--shadow-sm);">Submit Application Form Directly</button>
            </div>
        `;
        
        document.getElementById('showApplyFormBtn').addEventListener('click', () => {
            const formBox = document.getElementById('applyContainer');
            formBox.style.display = 'block';
            window.scrollTo({ top: formBox.offsetTop, behavior: 'smooth' });
        });

    } catch (e) {
        container.innerHTML = "<h3 style='color:var(--error-color);'>Connection Failed. Spin up backend network operations properly.</h3>";
    }
}

// Isolating POST operation inside rigid module components isolating parameters securely
function setupApplicationSystem(userId, jobId) {
    const applyForm = document.getElementById('applyForm');
    
    applyForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Block hard redirect tracking dynamically cleanly
        
        const resumeUrl = document.getElementById('resumeUrl').value.trim();
        const submitBtn = applyForm.querySelector('button[type="submit"]');
        
        submitBtn.disabled = true;
        submitBtn.textContent = "Committing Transaction Natively...";
        
        const payload = { userId, jobId, resumeUrl };
        
        try {
            const response = await fetch('http://localhost:8080/api/applications', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            
            const alertBox = document.getElementById('applyAlert');
            alertBox.style.display = 'block';
            
            if (response.ok) {
                alertBox.className = 'alert success';
                alertBox.textContent = "Application Verified! File tracked perfectly locally. Navigating back...";
                applyForm.reset();
                submitBtn.textContent = "File Securely Locked";
                
                // Return to dashboard effectively mimicking SPA frameworks like React natively
                setTimeout(() => { window.location.href = 'user-dashboard.html'; }, 2000);
            } else {
                const errorText = await response.text(); 
                alertBox.className = 'alert error';
                // Effectively parses IllegalStateException mapping exactly out of Spring Service Logic!
                alertBox.textContent = errorText || "Database collision overridden.";
                submitBtn.disabled = false;
                submitBtn.textContent = "Override Attempt Form";
            }
        } catch (error) {
            console.error("Transmission completely dropped.", error);
        }
    });
}
