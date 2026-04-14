document.addEventListener('DOMContentLoaded', async () => {
    const adminId = localStorage.getItem('adminId');
    if (!adminId) {
        window.location.href = 'admin-login.html';
        return;
    }

    generateRecruitmentAnalytics();
});

async function generateRecruitmentAnalytics() {
    try {
        // Fetch Parallel Streams for Analytics
        const [userRes, jobRes, appRes] = await Promise.all([
            fetch('http://localhost:8080/api/users'),
            fetch('http://localhost:8080/api/jobs'),
            fetch('http://localhost:8080/api/applications')
        ]);

        const users = await userRes.json();
        const jobs = await jobRes.json();
        const apps = await appRes.json();

        // Update Summary Nodes
        document.getElementById('reportUsers').textContent = users.length;
        document.getElementById('reportJobs').textContent = jobs.length;
        document.getElementById('reportApps').textContent = apps.length;

        const approvedApps = apps.filter(a => a.status === 'APPROVED').length;
        const successRate = apps.length > 0 ? ((approvedApps / apps.length) * 100).toFixed(1) : 0;
        document.getElementById('reportSuccess').textContent = successRate + '%';

        // Generate District Distribution Logic
        const districtList = document.getElementById('districtStats');
        const counts = {};

        // Tally Citizen Geography
        users.forEach(u => {
            if (u.district) {
                // Extracts the city/district part from the long map string
                const d = u.district.split(',')[0].trim();
                counts[d] = (counts[d] || 0) + 1;
            }
        });

        districtList.innerHTML = '';
        const sortedDistricts = Object.entries(counts).sort((a,b) => b[1] - a[1]);

        if (sortedDistricts.length === 0) {
            districtList.innerHTML = '<p style="color:#888;">No geographic data synced from citizen maps yet.</p>';
        } else {
            sortedDistricts.forEach(([name, count]) => {
                const barWidth = Math.min((count / users.length) * 100, 100);
                const item = document.createElement('div');
                item.style.marginBottom = '1rem';
                item.innerHTML = `
                    <div style="display:flex; justify-content:space-between; margin-bottom:0.4rem; font-size:14px;">
                        <span><strong>${name}</strong></span>
                        <span>${count} Citizens</span>
                    </div>
                    <div style="width:100%; height:8px; background:#eee; border-radius:4px; overflow:hidden;">
                        <div style="width:${barWidth}%; height:100%; background:var(--primary-color); border-radius:4px;"></div>
                    </div>
                `;
                districtList.appendChild(item);
            });
        }

    } catch (e) {
        console.error(e);
        document.getElementById('districtStats').innerHTML = '<p style="color:#dc3545;">Failed to generate analytics. Verify API availability.</p>';
    }
}
