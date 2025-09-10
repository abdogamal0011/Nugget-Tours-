function loadPosts() {
    const posts = JSON.parse(localStorage.getItem('posts') || '[]');
    const postsList = document.getElementById('posts-list');
    postsList.innerHTML = '';
    posts.forEach((post, idx) => {
        const li = document.createElement('li');
        li.textContent = post;
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.style.marginLeft = '1em';
        delBtn.onclick = () => deletePost(idx);
        li.appendChild(delBtn);
        postsList.appendChild(li);
    });
}