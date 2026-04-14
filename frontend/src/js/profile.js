document.addEventListener('DOMContentLoaded', async () => {
    
    // Abstract Token Management securely mapping across local parameters
    const userId = localStorage.getItem('userId');
    if (!userId || localStorage.getItem('userRole') !== 'USER') {
        window.location.href = 'login.html';
        return;
    }

    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.clear();
        window.location.href = '../../index.html';
    });

    // 1. Initial State Initialization locking explicit variables cleanly
    await fetchProfilePayload(userId);

    // 2. Safely capture the event avoiding weird JS submit propagation completely naturally
    const form = document.getElementById('profileForm');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        await updateProfilePayload(userId);
    });
    initProfileMap();
});

let map, marker;
function initProfileMap() {
    // Standard view isolation centering on a neutral administrative coordinate
    map = L.map('map').setView([20.5937, 78.9629], 5); 

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    map.on('click', async (e) => {
        const { lat, lng } = e.latlng;
        resolveLocation(lat, lng);
    });

    // GPS Geolocation Handler
    document.getElementById('locateUserBtn').addEventListener('click', () => {
        if (!navigator.geolocation) return alert("Geolocation not supported by logic.");
        
        navigator.geolocation.getCurrentPosition(position => {
            const { latitude, longitude } = position.coords;
            const loc = [latitude, longitude];
            map.setView(loc, 13);
            resolveLocation(latitude, longitude);
        }, () => {
             alert("Access Denied. Please enable location permissions in browser.");
        });
    });

    // Search Engine Handler (Debounced)
    let searchTimeout;
    document.getElementById('mapSearch').addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(async () => {
            const query = e.target.value;
            if (query.length < 3) return;
            
            try {
                const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${query}&accept-language=en`);
                const data = await res.json();
                if (data && data.length > 0) {
                    const lat = data[0].lat;
                    const lon = data[0].lon;
                    map.setView([lat, lon], 12);
                    resolveLocation(lat, lon);
                }
            } catch (err) {}
        }, 800);
    });
}

async function resolveLocation(lat, lng) {
    if (marker) marker.setLatLng([lat, lng]);
    else marker = L.marker([lat, lng]).addTo(map);

    try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&accept-language=en`);
        const data = await res.json();
        const addr = data.address;
        
        const city = addr.city || addr.town || addr.village || addr.suburb || "";
        const district = addr.state_district || addr.county || "";
        const state = addr.state || "";
        const country = addr.country || "";

        // Build a detailed hierarchy string eliminating empty segments
        const fullLocation = [city, district, state, country]
            .filter(segment => segment.length > 0)
            .map(s => s.replace(' District', ''))
            .join(', ');

        document.getElementById('district').value = fullLocation;
    } catch (err) { console.error("Geocoding suspended", err); }
}

// Extrapolates pure string arrays avoiding structural leaks during mapping sequences
async function fetchProfilePayload(userId) {
    try {
        const response = await fetch(`http://localhost:8080/api/users/${userId}`);
        if (!response.ok) throw new Error('System token completely unrecognized');
        
        const user = await response.json();
        
        // Push aesthetic names statically isolating DOM anomalies cleanly
        document.getElementById('navUserName').textContent = `${user.firstName} ${user.lastName}`;
        
        // Execute field assignment logic perfectly mimicking backend constraints locally
        document.getElementById('firstName').value = user.firstName;
        document.getElementById('lastName').value = user.lastName;
        document.getElementById('email').value = user.email; // Remains functionally fixed
        document.getElementById('mobile').value = user.mobile;
        
        if(user.district) {
            document.getElementById('district').value = user.district;
            // Attempt to resolve coordinates for existing district if it exists to place marker
            setMapToDistrict(user.district);
        }

    } catch (err) {
        console.error(err);
        showAlert('profileAlert', 'Node connection suspended locally.', 'error');
    }
}

// Executes distinct PUT endpoint actively triggering JPA persistence cleanly securely naturally
async function updateProfilePayload(userId) {
    const btn = document.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Writing constraints to Architecture...';
    
    // Perfectly construct our UserUpdateRequest structure mirroring Java model precisely
    const payload = {
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        mobile: document.getElementById('mobile').value.trim(),
        district: document.getElementById('district').value.trim()
    };
    
    try {
        const response = await fetch(`http://localhost:8080/api/users/${userId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        if (response.ok) {
            showAlert('profileAlert', 'Configuration arrays synced directly to internal database flawlessly.', 'success');
            
            // Silently updates sidebars rendering properties correctly natively avoiding page reload shock
            const freshUser = await response.json();
            document.getElementById('navUserName').textContent = `${freshUser.firstName} ${freshUser.lastName}`;
            
            // Soft reset alert timing visually gracefully
            setTimeout(() => { document.getElementById('profileAlert').style.display='none'; }, 4000);
        } else {
            // Parses specific Java standard exception logs dynamically
            const errParam = await response.text();
            showAlert('profileAlert', errParam || 'Database violation exception trapped cleanly.', 'error');
        }
    } catch (err) {
        console.error("Payload Serialization Disrupted natively.", err);
        showAlert('profileAlert', 'Critical offline failure mapped locally.', 'error');
    } finally {
        btn.disabled = false;
        btn.textContent = 'Lock & Synchronize Database Node';
    }
}

// Dedicated generic standard mapping utility cleanly isolated seamlessly naturally
function showAlert(elementId, message, type) {
    const alertBox = document.getElementById(elementId);
    if(alertBox) {
        alertBox.textContent = message;
        alertBox.className = `alert ${type}`;
        alertBox.style.display = 'block';
    }
}

async function setMapToDistrict(districtName) {
    try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${districtName}&accept-language=en`);
        const data = await res.json();
        if (data && data.length > 0) {
            const loc = [data[0].lat, data[0].lon];
            map.setView(loc, 10);
            if (marker) marker.setLatLng(loc);
            else marker = L.marker(loc).addTo(map);
        }
    } catch (e) {}
}
