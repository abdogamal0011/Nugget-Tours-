const VALID_USER = { username: 'admin', password: 'password' };

function isLoggedIn() {
  return localStorage.getItem('loggedIn') === 'true';
}

document.getElementById('login-btn').addEventListener('click', () => {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const errorDiv = document.getElementById('login-error');
  if (username === VALID_USER.username && password === VALID_USER.password) {
    localStorage.setItem('loggedIn', 'true');
    errorDiv.textContent = '';
    showHome();
    setActiveNav('home');
  } else {
    errorDiv.textContent = 'Invalid credentials';
  }
});

document.getElementById('logout-btn').addEventListener('click', () => {
  localStorage.removeItem('loggedIn');
  showLogin();
});