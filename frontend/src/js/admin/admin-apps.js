document.addEventListener('DOMContentLoaded', () => {
    
    // Explicit binding to Applications UI natively avoiding overlapping general API scripts
    const appsTableNode = document.getElementById('appsTableBody');
    if (appsTableNode) {
        loadReviewPipelineTable(appsTableNode);
    }
});

async function loadReviewPipelineTable(container) {
    try {
        // Targets mapping directly to ApplicationController global array properly
        const response = await fetch('http://localhost:8080/api/applications');
        if(!response.ok) throw new Error("Data Block");
        const apps = await response.json();
        
        container.innerHTML = '';
        
        if (apps.length === 0) {
            container.innerHTML = "<tr><td colspan='6' style='text-align:center;'>No job applications available yet.</td></tr>";
            return;
        }

        apps.forEach(app => {
            const tr = document.createElement('tr');
            
            // Format explicitly referencing static enumerations securely eliminating mapping conflicts visually
            const st = app.status ? app.status.toUpperCase() : 'PENDING';
            const selectHtml = `
                <select id="status_${app.id}" class="admin-form-ctrl" style="width:100%;">
                    <option value="PENDING" ${st==='PENDING'?'selected':''}>Pending</option>
                    <option value="UNDER REVIEW" ${st.includes('REVIEW')?'selected':''}>Under Review</option>
                    <option value="SHORTLISTED" ${st==='SHORTLISTED'?'selected':''}>Shortlisted</option>
                    <option value="APPROVED" ${st==='APPROVED'?'selected':''}>Approved</option>
                    <option value="REJECTED" ${st==='REJECTED'?'selected':''}>Rejected</option>
                </select>
            `;

            tr.innerHTML = `
                <td>
                    <strong>${app.userFullName}</strong><br>
                    <a href="mailto:${app.userEmail}" style="font-size:0.8rem; color:#888;">${app.userEmail}</a>
                </td>
                <td style="font-weight:600; color:var(--primary-color);">${app.jobTitle}</td>
                <td>
                    <a href="${app.resumeUrl}" target="_blank" style="color:#007bff; font-weight:600; text-decoration:underline;">Primary Resume</a>
                    <br><button onclick="showUserArtifacts('${app.userId}', '${app.userFullName.replace("'", "\\'")}')" class="btn btn-sm" style="margin-top:0.5rem; padding: 2px 8px; font-size:0.75rem; background:#f0f0f0; border:1px solid #ddd; color:#555;">Inspect All Artifacts</button>
                </td>
                <td>${selectHtml}</td>
                <td>
                    <!-- Retains any prior remarks securely via internal rendering nodes smoothly -->
                    <textarea id="remarks_${app.id}" class="admin-form-ctrl" style="width:100%;" rows="2" placeholder="Leave remarks for the applicant...">${app.remarks || ''}</textarea>
                </td>
                <td style="text-align:right; vertical-align:middle;">
                    <!-- Passes full ID array securely triggering the update function flawlessly natively -->
                    <button onclick="updatePipeline('${app.id}')" class="td-action-btn" style="background:#092c4c; box-shadow:0 2px 4px rgba(0,0,0,0.1);">Update Status</button>
                </td>
            `;
            container.appendChild(tr);
        });
        
    } catch (e) {
        container.innerHTML = "<tr><td colspan='6' style='color:#dc3545;'>Failed to load applications. Please check your connection.</td></tr>";
    }
}

// Dispatches a highly specific PUT method accurately mapping directly against ApplicationStatusUpdateRequest natively
async function updatePipeline(appId) {
    const statusVal = document.getElementById(`status_${appId}`).value;
    const remVal = document.getElementById(`remarks_${appId}`).value.trim();
    
    const payload = {
        status: statusVal,
        remarks: remVal
    };
    
    try {
        const response = await fetch(`http://localhost:8080/api/applications/${appId}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        const alertBox = document.getElementById('appAlert');
        alertBox.style.display = 'block';
        
        if (response.ok) {
            alertBox.className = 'alert success';
            alertBox.textContent = `Application status updated successfully!`;
            
            // Fast CSS tracking fade bypassing heavy reload architectures organically 
            setTimeout(()=> { alertBox.style.display = 'none'}, 4000);
        } else {
            alertBox.className = 'alert error';
            alertBox.textContent = "Failed to update application. Please try again.";
        }
    } catch (e) {
        alert("Server connection error.");
    }
}

// Interacts with global Supabase instance to list all artifacts for a specific user
async function showUserArtifacts(userId, fullName) {
    const modal = document.getElementById('artifactModal');
    const list = document.getElementById('modalArtifactList');
    const title = document.getElementById('modalUserName');
    
    title.textContent = `Artifacts: ${fullName}`;
    list.innerHTML = '<p style="color:#888; font-family:monospace;">Connecting to storage nodes...</p>';
    modal.style.display = 'flex';
    
    const client = window.supabaseClient;
    if (!client) {
        list.innerHTML = '<p class="alert error">Supabase connection failed.</p>';
        return;
    }

    try {
        const { data, error } = await client.storage
            .from('artifacts')
            .list(userId, { limit: 50 });

        if (error) throw error;
        
        list.innerHTML = '';
        
        if (!data || data.length === 0) {
            list.innerHTML = '<p style="color:#666; padding:1rem; background:#f8f9fa; border-radius:6px;">This user has not uploaded any additional configurations.</p>';
            return;
        }

        data.forEach(item => {
            const { data: urlData } = client.storage
                .from('artifacts')
                .getPublicUrl(`${userId}/${item.name}`);

            const el = document.createElement('div');
            el.style.cssText = 'background:#fff; padding:1rem; border:1px solid #eee; border-radius:8px; margin-bottom:0.75rem; display:flex; justify-content:space-between; align-items:center;';
            el.innerHTML = `
                <div>
                    <h4 style="margin:0; color:var(--primary-color); font-size:0.95rem;">${item.name.replace(/^\d+_/, '')}</h4>
                    <p style="margin:0.25rem 0 0 0; font-size:0.8rem; color:#888;">Uploaded: ${new Date(item.created_at).toLocaleDateString()}</p>
                </div>
                <a href="${urlData.publicUrl}" target="_blank" class="btn btn-secondary btn-sm" style="font-size:0.75rem;">View File</a>
            `;
            list.appendChild(el);
        });

    } catch (err) {
        console.error(err);
        list.innerHTML = '<p style="color:#dc3545;">Failed to load user configuration segments.</p>';
    }
}
