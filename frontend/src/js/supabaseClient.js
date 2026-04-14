/**
 * Supabase Client Configuration
 * This file initializes the Supabase client for use throughout the frontend.
 * 
 * IMPORTANT: In a production environment, never hardcode your credentials.
 * These should be managed via environment variables or a secure configuration service.
 */

// These constants should ideally be injected by your build tool or a local dev server.
// For now, they are mapped to the expectations of the .env file.
const SUPABASE_URL = 'https://ygbfmdygeeedlmbnyyxc.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlnYmZtZHlnZWVlZGxtYm55eXhjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2MjI2NzEsImV4cCI6MjA5MTE5ODY3MX0.EGuDSsCJ3dLY9dsdO3ju__VhrpgLYtUAaqn3DmBRYSc';

// Initialize the global supabase instance specifically on the window object to ensure cross-file availability
window.supabaseClient = null;

if (window.supabase && window.supabase.createClient) {
    window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} else {
    console.warn('Supabase library not detected. Ensure the CDN script is loaded in your HTML.');
}

// Fallback for older code referencing a local variable
var supabase = window.supabaseClient;

// Export for use in other scripts (if using modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = supabase;
}
