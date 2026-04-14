document.addEventListener('DOMContentLoaded', async () => {
    const adminId = localStorage.getItem('adminId');
    if (!adminId) {
        window.location.href = 'admin-login.html';
        return;
    }

    // Initialize global supabase from the shared client
    const client = window.supabaseClient;
    if (!client) {
        console.error("Supabase client failed to load.");
        return;
    }

    loadAllArtifacts(client);
});

async function loadAllArtifacts(client) {
    const listContainer = document.getElementById('allArtifactsList');
    
    try {
        // 1. List all "folders" (which are userIds) in the bucket
        const { data: folders, error: folderError } = await client.storage
            .from('artifacts')
            .list('', { limit: 100 });

        if (folderError) throw folderError;

        listContainer.innerHTML = '';

        if (!folders || folders.length === 0) {
            listContainer.innerHTML = '<p>No artifacts found in the system cloud.</p>';
            return;
        }

        // 2. For each folder, list the files
        for (const folder of folders) {
            // Folders usually have no metadata in the list result other than name
            if (folder.id === null) { // This signifies it's likely a directory in Supabase storage list
                const { data: files, error: fileError } = await client.storage
                    .from('artifacts')
                    .list(folder.name);
                
                if (fileError) continue;

                files.forEach(file => {
                    const { data: urlData } = client.storage
                        .from('artifacts')
                        .getPublicUrl(`${folder.name}/${file.name}`);

                    const el = document.createElement('div');
                    el.className = 'artifact-admin-card';
                    el.innerHTML = `
                        <div class="artifact-info">
                            <span class="user-tag">UID: ${folder.name}</span>
                            <h4 style="margin-top:0.5rem;">${file.name.replace(/^\d+_/, '')}</h4>
                            <p style="font-size:0.8rem; color:#888;">Size: ${(file.metadata.size / 1024).toFixed(1)} KB • Uploaded: ${new Date(file.created_at).toLocaleString()}</p>
                        </div>
                        <div class="actions">
                            <a href="${urlData.publicUrl}" target="_blank" class="btn btn-secondary btn-sm">Review File</a>
                        </div>
                    `;
                    listContainer.appendChild(el);
                });
            }
        }

        if (listContainer.innerHTML === '') {
            listContainer.innerHTML = '<p>No files found in identified storage nodes.</p>';
        }

    } catch (err) {
        console.error(err);
        listContainer.innerHTML = `<p style="color:#dc3545;">Security Bridge Failed: ${err.message}</p>`;
    }
}
