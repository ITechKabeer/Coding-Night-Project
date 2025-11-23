// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Theme load
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    body.classList.add('dark-theme');
    themeToggle.innerHTML = '☀️';
}
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    const theme = body.classList.contains('dark-theme') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
    themeToggle.innerHTML = theme === "dark" ? "☀️" : "🌙";
});

// Login button
document.getElementById('loginBtn').addEventListener('click', () => {
    window.location.href = '/login-form/index.html';
});

// Load posts
let posts = JSON.parse(localStorage.getItem('posts')) || [];

if (posts.length === 0) {
    posts = [
        {
            id: 1,
            author: 'John Doe',
            username: '@johndoe',
            content: 'Just finished working on a new project!',
            timestamp: new Date().toISOString(),
            likes: 5,
            comments: [],
            liked: false,
            shares: 0
        }
    ];
    localStorage.setItem('posts', JSON.stringify(posts));
}

// DOM
const postsContainer = document.getElementById('postsContainer');
const createPostBtn = document.getElementById('createPostBtn');
const postContent = document.getElementById('postContent');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');

// Modal
const editModal = document.getElementById('editModal');
const editPostTextarea = document.getElementById('editPostTextarea');
const closeModal = document.getElementById('closeModal');
const cancelEdit = document.getElementById('cancelEdit');
const saveEdit = document.getElementById('saveEdit');
let currentEditPostId = null;

// Render posts
function renderPosts(postsToRender = posts) {
    postsContainer.innerHTML = '';

    if (postsToRender.length === 0) {
        postsContainer.innerHTML = '<div class="post"><p>No posts found.</p></div>';
        return;
    }

    postsToRender.forEach(post => {
        postsContainer.innerHTML += `
            <div class="post">
                <div class="post-header">
                    <div class="post-user-info">
                        <div class="avatar">${post.author.charAt(0)}</div>
                        <div class="post-info">
                            <h3>${post.author}</h3>
                            <span>${post.username} • ${formatTime(post.timestamp)}</span>
                        </div>
                    </div>
                    <div class="post-options">
                        <button class="options-btn">⋯</button>
                        <div class="options-menu">
                            <button class="option-item edit" data-id="${post.id}">✏️ Edit</button>
                            <button class="option-item delete" data-id="${post.id}">🗑️ Delete</button>
                        </div>
                    </div>
                </div>
                <div class="post-content"><p>${post.content}</p></div>
                <div class="post-actions">
                    <button class="action-btn" data-action="like" data-id="${post.id}">
                        ${post.liked ? '❤️' : '🤍'} <span>${post.likes}</span>
                    </button>
                    <button class="action-btn" data-action="comment" data-id="${post.id}">💬 ${post.comments.length}</button>
                    <button class="action-btn" data-action="share" data-id="${post.id}">🔄 ${post.shares}</button>
                </div>
                <div class="comments-section" id="comments-${post.id}" style="display:none">
                    ${post.comments.map(c => `
                        <div class="comment">
                            <strong>${c.author}</strong> <span>${formatTime(c.timestamp)}</span>
                            <p>${c.content}</p>
                        </div>
                    `).join('')}
                    <input type="text" id="comment-input-${post.id}" placeholder="Write a comment...">
                    <button class="post-btn" data-action="add-comment" data-id="${post.id}">Post</button>
                </div>
            </div>
        `;
    });
}

// GLOBAL CLICK HANDLER ✅
postsContainer.onclick = (e) => {
    const action = e.target.dataset.action;
    const id = parseInt(e.target.dataset.id);

    if (!action || !id) return;

    const post = posts.find(p => p.id === id);

    if (action === "like") {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
    }

    if (action === "comment") {
        const section = document.getElementById(`comments-${id}`);
        section.style.display = section.style.display === "none" ? "block" : "none";
    }

    if (action === "add-comment") {
        const input = document.getElementById(`comment-input-${id}`);
        if (input.value.trim()) {
            post.comments.push({
                id: post.comments.length + 1,
                author: "John Doe",
                content: input.value,
                timestamp: new Date().toISOString()
            });
            input.value = "";
        }
    }

    if (action === "share") {
        navigator.clipboard.writeText(post.content);
        alert("Copied!");
        post.shares++;
    }

    localStorage.setItem('posts', JSON.stringify(posts));
    renderPosts();
};

// EDIT / DELETE ✅
document.addEventListener("click", e => {
    if (e.target.classList.contains("edit")) {
        const id = parseInt(e.target.dataset.id);
        const post = posts.find(p => p.id === id);
        currentEditPostId = id;
        editPostTextarea.value = post.content;
        editModal.classList.add("show");
    }

    if (e.target.classList.contains("delete")) {
        const id = parseInt(e.target.dataset.id);
        posts = posts.filter(p => p.id !== id);
        localStorage.setItem('posts', JSON.stringify(posts));
        renderPosts();
    }
});

// Modal buttons
closeModal.onclick = cancelEdit.onclick = () => {
    editModal.classList.remove("show");
};

saveEdit.onclick = () => {
    const post = posts.find(p => p.id === currentEditPostId);
    post.content = editPostTextarea.value.trim();
    post.timestamp = new Date().toISOString();
    localStorage.setItem('posts', JSON.stringify(posts));
    renderPosts();
    editModal.classList.remove("show");
};

// Add post
createPostBtn.addEventListener("click", () => {
    const content = postContent.value.trim();
    if (!content) return;

    posts.unshift({
        id: Date.now(),
        author: "John Doe",
        username: "@johndoe",
        content,
        timestamp: new Date().toISOString(),
        likes: 0,
        comments: [],
        liked: false,
        shares: 0
    });

    postContent.value = "";
    localStorage.setItem('posts', JSON.stringify(posts));
    renderPosts();
});



document.addEventListener('click', (e) => {
    // Check if clicked on options button
    if (e.target.classList.contains('options-btn')) {
        const menu = e.target.nextElementSibling; // .options-menu
        menu.classList.toggle('show');
    } else {
        // Close all menus if clicked outside
        document.querySelectorAll('.options-menu').forEach(menu => menu.classList.remove('show'));
    }
});


// Search
searchInput.addEventListener("input", () => {
    const q = searchInput.value.toLowerCase();
    renderPosts(
        posts.filter(p =>
            p.content.toLowerCase().includes(q) ||
            p.author.toLowerCase().includes(q)
        )
    );
});

// Sort
sortSelect.addEventListener("change", () => {
    let sorted = [...posts];

    if (sortSelect.value === "newest") sorted.sort((a,b)=>new Date(b.timestamp)-new Date(a.timestamp));
    if (sortSelect.value === "oldest") sorted.sort((a,b)=>new Date(a.timestamp)-new Date(b.timestamp));
    if (sortSelect.value === "most-liked") sorted.sort((a,b)=>b.likes-a.likes);

    renderPosts(sorted);
});

// Time format
function formatTime(t) {
    return new Date(t).toLocaleTimeString();
}

// Initial render
renderPosts();
