document.addEventListener('DOMContentLoaded', () => {
  if (isLoggedIn()) {
    showHome();
    setActiveNav('home');
  } else {
    showLogin();
    document.getElementById('nav-posts').style.display = 'none';
  }

  document.getElementById('go-to-posts').onclick = () => {
    if (isLoggedIn()) {
      showDashboard();
      setActiveNav('posts');
    } else {
      showLogin();
    }
  };
  document.getElementById('nav-home').onclick = (e) => {
    e.preventDefault();
    if (isLoggedIn()) {
      showHome();
      setActiveNav('home');
    } else {
      showLogin();
    }
  };
  document.getElementById('nav-posts').onclick = (e) => {
    e.preventDefault();
    if (isLoggedIn()) {
      showDashboard();
      setActiveNav('posts');
    } else {
      showLogin();
    }
  };
});

function showLogin() {
  document.getElementById('home-section').style.display = 'none';
  document.getElementById('login-section').style.display = 'block';
  document.getElementById('dashboard-section').style.display = 'none';
  setActiveNav(null);
  document.getElementById('nav-posts').style.display = 'none';
  document.getElementById('nav-logout').style.display = 'none';
}

function showHome() {
  document.getElementById('home-section').style.display = 'flex';
  document.getElementById('login-section').style.display = 'none';
  document.getElementById('dashboard-section').style.display = 'none';
  setActiveNav('home');
  document.getElementById('nav-posts').style.display = '';
  document.getElementById('nav-logout').style.display = '';
}

function showDashboard() {
  document.getElementById('home-section').style.display = 'none';
  document.getElementById('login-section').style.display = 'none';
  document.getElementById('dashboard-section').style.display = 'block';
  setActiveNav('posts');
  document.getElementById('nav-posts').style.display = '';
  document.getElementById('nav-logout').style.display = '';
  loadPosts();
  // Remove logout button from posts page if present
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) logoutBtn.style.display = 'none';
}

function setActiveNav(tab) {
  document.getElementById('nav-home').classList.remove('active');
  document.getElementById('nav-posts').classList.remove('active');
  if (tab === 'home') {
    document.getElementById('nav-home').classList.add('active');
  } else if (tab === 'posts') {
    document.getElementById('nav-posts').classList.add('active');
  }
}

// Navbar scroll animation
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 10) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Navbar logout click
document.getElementById('nav-logout').onclick = (e) => {
  e.preventDefault();
  localStorage.removeItem('loggedIn');
  showLogin();
};