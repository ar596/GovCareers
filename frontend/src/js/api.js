// Unified configuration pointing accurately to your Spring Boot REST ports
const API_BASE_URL = 'http://localhost:8080/api';

const api = {
    // Encapsulated Async Fetch configuration protecting DOM-level memory leaks
    async post(endpoint, data) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            const result = await response.json();
            return { ok: response.ok, status: response.status, data: result };
        } catch (error) {
            console.error('API Connect Error:', error);
            return { ok: false, data: { message: 'Network disconnected or Server Boot Failed natively.' } };
        }
    }
};
