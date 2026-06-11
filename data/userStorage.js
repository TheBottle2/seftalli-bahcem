const USERS_KEY = 'seftalibahcem_users';
const CURRENT_USER_KEY = 'seftalibahcem_currentUser';
window.currentUser = null;

function getUsers() {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
}
function saveUsers(users) { localStorage.setItem(USERS_KEY, JSON.stringify(users)); }
function loadCurrentUser() {
    const data = localStorage.getItem(CURRENT_USER_KEY);
    if (data) {
        window.currentUser = JSON.parse(data);
        const users = getUsers();
        const found = users.find(u => u.email === window.currentUser.email);
        if (!found) { window.currentUser = null; localStorage.removeItem(CURRENT_USER_KEY); }
        else window.currentUser = found;
    }
}
function saveCurrentUser() {
    if (window.currentUser) localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(window.currentUser));
    else localStorage.removeItem(CURRENT_USER_KEY);
}