// Simple helpers to store/retrieve auth token + username in localStorage.
const TOKEN_KEY = 'access_token';
const USERNAME_KEY = 'username';

// Read the current auth token (or null if missing).
export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

// Save/update the auth token after login.
export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

// Remove the auth token and username (logout).
export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USERNAME_KEY);
}

// Read the saved username (or null if missing).
export function getUsername() {
  return localStorage.getItem(USERNAME_KEY);
}

// Save/update the username after login.
export function setUsername(name) {
  localStorage.setItem(USERNAME_KEY, name);
}
