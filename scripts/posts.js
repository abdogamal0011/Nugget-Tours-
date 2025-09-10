const API_URL = 'https://jsonplaceholder.typicode.com/posts';

let posts = [];
let filteredPosts = [];
let currentPage = 1;
let pageSize = 5;
let sortField = 'id';
let sortOrder = 'asc';
let searchQuery = '';

const postsList = document.getElementById('posts-list');
const postError = document.getElementById('post-error');

// Add controls for search, sort, and pagination
function renderControls() {
  const postsSection = document.getElementById('posts-section');
  if (!document.getElementById('posts-controls')) {
    const controls = document.createElement('div');
    controls.id = 'posts-controls';
    controls.innerHTML = `
      <div class="controls-row">
      
        <input type="text" id="search-input" placeholder="Search title/body">
        <select id="sort-field">
          <option value="id">Sort by ID</option>
          <option value="title">Sort by Title</option>
        </select>
        <select id="sort-order">
          <option value="asc">ASC</option>
          <option value="desc">DESC</option>
        </select>
        <select id="page-size">
          <option value="3">3/page</option>
          <option value="5" selected>5/page</option>
          <option value="10">10/page</option>
        </select>
      </div>
      
    `;
    postsSection.insertBefore(controls, postsList);

    document.getElementById('search-input').addEventListener('input', e => {
      searchQuery = e.target.value.toLowerCase();
      currentPage = 1;
      filterAndRender();
    });
    document.getElementById('sort-field').addEventListener('change', e => {
      sortField = e.target.value;
      filterAndRender();
    });
    document.getElementById('sort-order').addEventListener('change', e => {
      sortOrder = e.target.value;
      filterAndRender();
    });
    document.getElementById('page-size').addEventListener('change', e => {
      pageSize = parseInt(e.target.value, 10);
      currentPage = 1;
      filterAndRender();
    });
  }
}

async function loadPosts() {
  postsList.innerHTML = '<li>Loading...</li>';
  postError.textContent = '';
  renderControls();
  try {
    const res = await fetch(API_URL + '?_limit=50');
    if (!res.ok) throw new Error('Failed to fetch posts');
    posts = await res.json();
    currentPage = 1;
    filterAndRender();
  } catch (err) {
    postsList.innerHTML = '';
    postError.textContent = 'Error loading posts.';
  }
}

function filterAndRender() {
  // Filter
  filteredPosts = posts.filter(
    post =>
      post.title.toLowerCase().includes(searchQuery) ||
      post.body.toLowerCase().includes(searchQuery)
  );
  // Sort
  filteredPosts.sort((a, b) => {
    let vA = a[sortField], vB = b[sortField];
    if (typeof vA === 'string') vA = vA.toLowerCase();
    if (typeof vB === 'string') vB = vB.toLowerCase();
    if (vA < vB) return sortOrder === 'asc' ? -1 : 1;
    if (vA > vB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });
  renderPosts();
}

function renderPosts() {
  postsList.innerHTML = '';
  postError.textContent = '';
  if (filteredPosts.length === 0) {
    postsList.innerHTML = '<li>No posts found.</li>';
    renderPagination();
    return;
  }
  const totalPages = Math.ceil(filteredPosts.length / pageSize);
  if (currentPage > totalPages) currentPage = totalPages || 1;
  const start = (currentPage - 1) * pageSize;
  const end = start + pageSize;
  const pagePosts = filteredPosts.slice(start, end);

  // Table header
  const table = document.createElement('table');
  table.style.width = '100%';
  table.innerHTML = `
  <div class="box max-w-2xl ">
    <div></div>
    <div></div>
    <div></div>
    <div></div>
    <div></div>
    <div></div>
    <div></div>
    <div></div>
    <div></div>
    <div></div>
  </div>
    <thead>
      <tr>
        <th>ID</th>
        <th>Title</th>
        <th>Body</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  const tbody = table.querySelector('tbody');
  pagePosts.forEach(post => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${post.id}</td>
      <td>${escapeHtml(post.title)}</td>
      <td>${escapeHtml(post.body)}</td>
      <td><button onclick="deletePost(${post.id})">Delete</button></td>
    `;
    tbody.appendChild(tr);
  });
  postsList.appendChild(table);

  // Render pagination under the table
  renderPagination();
}

function renderPagination() {
  const totalPages = Math.ceil(filteredPosts.length / pageSize);
  const pagination = document.getElementById('pagination');
  pagination.innerHTML = `
    <div class="pagination-row">
      <button id="prev-page" ${currentPage === 1 ? 'disabled' : ''}>Prev</button>
      <span id="page-info">Page ${filteredPosts.length === 0 ? 0 : currentPage} of ${totalPages}</span>
      <button id="next-page" ${currentPage === totalPages || totalPages === 0 ? 'disabled' : ''}>Next</button>
    </div>
  `;
  document.getElementById('prev-page').addEventListener('click', () => {
    if (currentPage > 1) {
      currentPage--;
      renderPosts();
    }
  });
  document.getElementById('next-page').addEventListener('click', () => {
    if (currentPage < totalPages) {
      currentPage++;
      renderPosts();
    }
  });
}

function updatePageInfo() {
  const totalPages = Math.ceil(filteredPosts.length / pageSize);
  document.getElementById('page-info').textContent =
    ` Page ${filteredPosts.length === 0 ? 0 : currentPage} of ${totalPages} `;
}

document.getElementById('add-post-btn').addEventListener('click', async () => {
  const newPostInput = document.getElementById('new-post');
  const postTitle = newPostInput.value.trim();
  const errorDiv = document.getElementById('post-error');
  if (!postTitle) {
    errorDiv.textContent = 'Post title cannot be empty.';
    return;
  }
  errorDiv.textContent = '';
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: postTitle, body: '', userId: 1 })
    });
    if (!res.ok) throw new Error('Failed to add post');
    const newPost = await res.json();
    posts.unshift(newPost); // Add to the top
    newPostInput.value = '';
    filterAndRender();
  } catch (err) {
    errorDiv.textContent = 'Error adding post.';
  }
});

window.deletePost = async function(id) {
  const errorDiv = document.getElementById('post-error');
  errorDiv.textContent = '';
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete post');
    posts = posts.filter(post => post.id !== id);
    filterAndRender();
  } catch (err) {
    errorDiv.textContent = 'Error deleting post.';
  }
};

// Utility to prevent XSS
function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[m]);
}

loadPosts();