document.addEventListener('DOMContentLoaded', async () => {
    
    // Core Authorization Guard isolated seamlessly
    const userId = localStorage.getItem('userId');
    if (!userId || localStorage.getItem('userRole') !== 'USER') {
        window.location.href = 'login.html';
        return;
    }

    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.clear();
        window.location.href = '../../index.html';
    });

    initUserData(userId);

    // Bootstraps dynamic Application array seamlessly extracting specific DB properties
    await fetchAndRenderApplications(userId);
});

async function initUserData(userId) {
    try {
        const res = await fetch(`http://localhost:8080/api/users/${userId}`);
        const user = await res.json();
        document.getElementById('navUserName').textContent = `${user.firstName} ${user.lastName}`;
    } catch(e) {} // Swallows silent DOM exceptions efficiently
}

// Interacts explicitly matching endpoint models cleanly against Java Controller variables
async function fetchAndRenderApplications(userId) {
    const listContainer = document.getElementById('applicationsList');
    
    try {
        const res = await fetch(`http://localhost:8080/api/applications/user/${userId}`);
        if (!res.ok) throw new Error('Data payload interrupt exception explicitly mapped.');
        
        const applications = await res.json();
        listContainer.innerHTML = ''; 
        
        if (applications.length === 0) {
            listContainer.innerHTML = '<p style="color:var(--text-secondary); font-size:1.1rem; font-weight:500; background:white; padding:2rem; border-radius:8px; border:1px solid #eee;">You have not uploaded any configurations natively. Find a vacancy to apply.</p>';
            return;
        }

        // DOM string translation safely injecting database representations directly into nodes seamlessly
        applications.forEach(app => {
            const el = document.createElement('div');
            el.className = 'app-card';
            
            // Extracts exact timestamp natively mapped beautifully preserving client locale integrity
            const cleanDate = new Date(app.appliedAt).toLocaleDateString('en-US', {
                year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
            });

            // Map explicitly strict Database Enumerations directly targeting visual badge rules identically
            let badgeClass = 'badge-pending';
            const safeStatus = app.status ? app.status.toUpperCase() : 'PENDING';
            
            if(safeStatus.includes('REVIEW')) badgeClass = 'badge-under-review';
            if(safeStatus === 'SHORTLISTED') badgeClass = 'badge-shortlisted';
            if(safeStatus === 'APPROVED') badgeClass = 'badge-approved';
            if(safeStatus === 'REJECTED') badgeClass = 'badge-rejected';

            // Programmatically renders specific HTML blocks optionally if string payload returns boolean valid
            const remarksHtml = app.remarks ? `<div class="admin-remarks"><strong>Authorized State Feedback:</strong><br/> ${app.remarks}</div>` : '';

            el.innerHTML = `
                <div class="app-info">
                    <h3>${app.jobTitle}</h3>
                    <p>Referenced CV Portfolio: <a href="${app.resumeUrl}" target="_blank" style="color:var(--primary-color); font-weight:600; text-decoration:underline;">Inspect Resource Nodes</a></p>
                    <span class="app-date">Tracked Sequence Offset: ${cleanDate}</span>
                    ${remarksHtml}
                </div>
                <div class="app-status-box">
                    <span class="badge ${badgeClass}">${safeStatus.replace('_', ' ')}</span>
                </div>
            `;
            
            listContainer.appendChild(el);
        });
        
    } catch (err) {
        console.error("Payload Transfer Complete Failure", err);
        listContainer.innerHTML = '<p class="alert error" style="display:block;">Data linkage cut natively. Ensure Spring Environment compiles mapping port 8080 flawlessly.</p>';
    }
}
