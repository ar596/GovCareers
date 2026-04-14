document.addEventListener('DOMContentLoaded', async () => {
    const userId = localStorage.getItem('userId');
    if (!userId || localStorage.getItem('userRole') !== 'USER') {
        window.location.href = 'login.html';
        return;
    }

    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.clear();
        window.location.href = '../../index.html';
    });

    initUserNav(userId);
    loadArtifacts(userId);

    const fileInput = document.getElementById('artifactFile');
    const uploadBtn = document.getElementById('uploadBtn');
    const selectedFileName = document.getElementById('selectedFileName');

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            selectedFileName.textContent = `Target Segment: ${e.target.files[0].name}`;
            uploadBtn.style.display = 'inline-block';
        }
    });

    uploadBtn.addEventListener('click', async () => {
        const file = fileInput.files[0];
        if (!file) return;

        uploadBtn.disabled = true;
        uploadBtn.textContent = 'Uploading to State Cloud...';

        try {
            // Use the global window instance established by supabaseClient.js
            const client = window.supabaseClient;
            if (!client) {
                throw new Error('Supabase client failed to initialize. Verify your .env credentials.');
            }

            const fileName = `${userId}/${Date.now()}_${file.name}`;
            const { data, error } = await client.storage
                .from('artifacts') // Assumes a bucket named 'artifacts' exists
                .upload(fileName, file);

            if (error) {
                if (error.message.includes('bucket not found')) {
                    throw new Error('Storage bucket "artifacts" not found. Please create it in your Supabase Dashboard.');
                }
                throw error;
            }

            const { data: urlData } = client.storage
                .from('artifacts')
                .getPublicUrl(fileName);

            showAlert('artifactAlert', 'Artifact synchronized successfully.', 'success');
            
            // In a real app, you'd save this URL to a DB table. 
            // Here we'll just reload the list (mocking persistence via storage list)
            fileInput.value = '';
            selectedFileName.textContent = '';
            uploadBtn.style.display = 'none';
            
            loadArtifacts(userId);

        } catch (err) {
            console.error(err);
            showAlert('artifactAlert', err.message || 'Upload protocol fail.', 'error');
        } finally {
            uploadBtn.disabled = false;
            uploadBtn.textContent = 'Execute Upload Sequence';
        }
    });
});

async function initUserNav(userId) {
    try {
        const res = await fetch(`http://localhost:8080/api/users/${userId}`);
        if (!res.ok) throw new Error('User not found');
        const user = await res.json();
        const displayName = (user.firstName && user.lastName) ? `${user.firstName} ${user.lastName}` : "Authenticated Citizen";
        document.getElementById('navUserName').textContent = displayName;
        if (typeof window.welcomeText !== 'undefined' || document.getElementById('welcomeText')) {
             const welcome = document.getElementById('welcomeText');
             if(welcome) welcome.textContent = `Welcome, ${user.firstName || 'Citizen'}!`;
        }
    } catch(e) {}
}

async function loadArtifacts(userId) {
    const listContainer = document.getElementById('artifactList');
    
    const client = window.supabaseClient;
    if (!client) return;
    
    try {
        const { data, error } = await client.storage
            .from('artifacts')
            .list(userId, {
                limit: 100,
                offset: 0,
                sortBy: { column: 'name', order: 'desc' },
            });

        if (error) throw error;

        listContainer.innerHTML = '';

        if (!data || data.length === 0) {
            listContainer.innerHTML = '<p style="color:var(--text-secondary);">No configurations active. Upload your first segment.</p>';
            return;
        }

        data.forEach(item => {
            const { data: urlData } = client.storage
                .from('artifacts')
                .getPublicUrl(`${userId}/${item.name}`);

            const el = document.createElement('div');
            el.className = 'artifact-card';
            el.innerHTML = `
                <div class="artifact-info">
                    <h4>${item.name.replace(/^\d+_/, '')}</h4>
                    <p>Modified: ${new Date(item.created_at).toLocaleDateString()}</p>
                </div>
                <div class="artifact-actions">
                    <a href="${urlData.publicUrl}" target="_blank" class="btn btn-secondary btn-sm">Inspect</a>
                    <button class="btn btn-sm" style="background:#dc3545; color:white;" onclick="deleteArtifact('${userId}/${item.name}')">Wipe</button>
                </div>
            `;
            listContainer.appendChild(el);
        });

    } catch (err) {
        console.error(err);
        listContainer.innerHTML = '<p style="color:#dc3545;">Failed to query artifact nodes. (Check if "artifacts" bucket exists and is public)</p>';
    }
}

async function deleteArtifact(path) {
    if (!confirm('Permanently wipe this artifact component?')) return;
    
    const client = window.supabaseClient;
    if (!client) return;

    try {
        const { error } = await client.storage
            .from('artifacts')
            .remove([path]);
            
        if (error) throw error;
        
        loadArtifacts(localStorage.getItem('userId'));
        showAlert('artifactAlert', 'Artifact wiped successfully.', 'success');
    } catch (err) {
        showAlert('artifactAlert', 'Wipe sequence interrupted.', 'error');
    }
}

function showAlert(elementId, message, type) {
    const alertBox = document.getElementById(elementId);
    if(alertBox) {
        alertBox.textContent = message;
        alertBox.className = `alert ${type}`;
        alertBox.style.display = 'block';
        setTimeout(() => { alertBox.style.display = 'none'; }, 4000);
    }
}
