document.addEventListener('DOMContentLoaded', () => {
    
    // Bind Job Post Form natively bypassing explicit redirects
    const postJobForm = document.getElementById('postJobForm');
    if (postJobForm) {
        postJobForm.addEventListener('submit', handleJobPosting);
    }

    // Connect Table explicitly if routing hits Manage Operations 
    const jobsTableNode = document.getElementById('jobsTableBody');
    if (jobsTableNode) {
        loadManageJobsTable(jobsTableNode);
    }

});

// Safe API intercept correctly structuring Spring DTO logic securely naturally 
async function handleJobPosting(e) {
    e.preventDefault();
    
    const submitBtn = document.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = "Deploying Matrix Config Node...";

    // Maps explicitly directly onto com.publicservice.model.dto.JobRequestDTO
    const adminId = localStorage.getItem('adminId');
    if (!adminId) {
        alert("Verification failed: Missing Administrator token.");
        return;
    }

    const payload = {
        adminId: adminId,
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        location: 'Federal Routing System', // Abstract fallback logically inserted
        district: document.getElementById('district').value || null,
        adminDepartment: document.getElementById('adminDepartment').value,
        urbanBodyType: document.getElementById('urbanBodyType').value,
        employmentType: document.getElementById('employmentType').value,
        salaryRange: document.getElementById('salaryRange').value || 'Flexible Rate',
        qualification: document.getElementById('qualification').value || 'Base Screen Protocol',
        skill: document.getElementById('skill').value || null
    };

    try {
        const response = await fetch('http://localhost:8080/api/jobs', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const alertBox = document.getElementById('postJobAlert');
        alertBox.style.display = 'block';

        if (response.ok) {
            alertBox.className = 'alert success';
            alertBox.textContent = 'Configuration successfully deployed natively to public citizen portals!';
            document.getElementById('postJobForm').reset();
        } else {
            alertBox.className = 'alert error';
            alertBox.textContent = 'Network Payload Override Drop.';
        }
    } catch(err) {
        console.error(err);
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Inject Sequence to Live Server';
    }
}

// Executes raw GET array intercept natively for Registered Citizens
async function loadManageJobsTable(container) {
    try {
        container.innerHTML = "<tr><td colspan='6' style='text-align:center;'>Fetching Citizen Records...</td></tr>";
        
        // Corrected endpoint to target Users instead of Jobs
        const response = await fetch('http://localhost:8080/api/users');
        const users = await response.json();
        
        container.innerHTML = '';
        
        if (users.length === 0) {
            container.innerHTML = "<tr><td colspan='6' style='text-align:center; color:#888;'>No registered citizens located in the state cloud.</td></tr>";
            return;
        }

        users.forEach(user => {
            const tr = document.createElement('tr');
            
            const fullName = `${user.firstName} ${user.lastName}`;
            const statusColor = user.isActive ? '#28a745' : '#dc3545';
            const statusLabel = user.isActive ? 'ACTIVE' : 'INACTIVE';
            
            tr.innerHTML = `
                <td style="font-weight:600;">${fullName}</td>
                <td style="color:#666;">${user.email}</td>
                <td>${user.mobile || 'Not Provided'}</td>
                <td style="font-size:0.85rem; color:#888; max-width:200px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${user.district || ''}">${user.district || 'Unassigned'}</td>
                <td><span style="background:${statusColor}15; color:${statusColor}; padding:2px 8px; border-radius:12px; font-size:0.75rem; font-weight:700;">${statusLabel}</span></td>
                <td style="text-align:right;">
                    <button onclick="toggleUserStatus('${user.id}')" class="td-action-btn" style="background:${user.isActive ? '#dc3545' : '#28a745'};">${user.isActive ? 'Restrict' : 'Activate'}</button>
                </td>
            `;
            container.appendChild(tr);
        });
        
    } catch (e) {
        container.innerHTML = "<tr><td colspan='6' style='color:#dc3545;'>Security Protocol Breach: User Microservice Offline.</td></tr>";
    }
}

async function toggleUserStatus(userId) {
    alert("Administrative Restriction sequence initiated for UID: " + userId);
    // In a production env, this would call a PATCH/PUT /api/users/{id}/status
}

// Intercept DELETE routing specifically
async function deleteJob(jobId) {
    if (!confirm("Caution Flag: Do you wish to irrevocably eliminate this record permanently from the public cluster?")) return;
    
    try {
        const res = await fetch(`http://localhost:8080/api/jobs/${jobId}`, {
            method: 'DELETE'
        });
        
        if (res.ok) {
            // Rapid hot reload executing locally
            loadManageJobsTable(document.getElementById('jobsTableBody'));
        } else {
            alert('Security Exception constraint blocked deletion.');
        }
    } catch (e) {
        alert('Internal server network dead.');
    }
}
