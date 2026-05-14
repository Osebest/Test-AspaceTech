const url = "https://jsonplaceholder.typicode.com/posts";

// Get all posts
let todos = [];
async function getPosts() {
  try {
    todos = await fetch(url).then((res) => res.json());
    document.getElementById("loadingIndicator").style.display = "none";
    displayPaginated(1);
  } catch (error) {
    console.log(error);
    document.getElementById("loadingIndicator").textContent =
      "Failed to load posts.";
  }
}

// Get single post
async function getSinglePost() {
  const id = document.getElementById("singlePostId").value;
  if (!id) return;

  const postContainer = document.getElementById("singlePost");
  postContainer.textContent = "Loading...";

  try {
    const res = await fetch(`${url}/${id}`).then((res) => res.json());
    postContainer.innerHTML = "";
    const title = document.createElement("strong");
    title.textContent = res.title;
    const body = document.createElement("p");
    body.textContent = res.body;
    body.style.marginTop = "6px";
    postContainer.appendChild(title);
    postContainer.appendChild(body);
  } catch (error) {
    console.log(error);
    postContainer.textContent = "Could not find that post.";
  }
}

// Create post
async function createPost() {
  const titleInput = document.getElementById("titleValue");
  const bodyInput = document.getElementById("bodyValue");
  const title = titleInput.value.trim();
  const body = bodyInput.value.trim();

  if (!title || !body) {
    showMessage("createdPostContainer", "Please fill in both fields.", "error");
    return;
  }

  try {
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({ title, body }),
    }).then((res) => res.json());

    showMessage(
      "createdPostContainer",
      `Post created — "${res.title}"`,
      "success",
    );
    titleInput.value = "";
    bodyInput.value = "";
  } catch (error) {
    console.log(error);
    showMessage("createdPostContainer", "Failed to create post.", "error");
  }
}

// Update post
async function updatePost(data, id) {
  try {
    const res = await fetch(`${url}/${id}`, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      method: "PATCH",
      body: JSON.stringify({
        title: data.title,
        body: data.body,
      }),
    }).then((res) => res.json());
    console.log(res);
  } catch (error) {
    console.log(error);
  }
}

// Delete single Post
async function deletePost() {
  const id = document.getElementById("deleteId").value;
  if (!id) return;

  try {
    await fetch(`${url}/${id}`, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      method: "DELETE",
    });

    showMessage("deleteResult", `Post #${id} deleted successfully.`, "success");
    document.getElementById("deleteId").value = "";
  } catch (error) {
    console.log(error);
    showMessage("deleteResult", "Failed to delete post.", "error");
  }
}

// Pagination
let currentPage = 1;
const itemsPerPage = 10;

function displayPaginated(page) {
  const begin = (page - 1) * itemsPerPage;
  const end = begin + itemsPerPage;
  const items = todos.slice(begin, end);
  const postContainer = document.getElementById("postList");
  postContainer.replaceChildren();

  for (const element of items) {
    const list = document.createElement("li");
    const idSpan = document.createElement("span");
    idSpan.className = "post-id";
    idSpan.textContent = "#" + element.id;

    const titleSpan = document.createElement("span");
    titleSpan.className = "post-title";
    titleSpan.textContent = element.title;

    const bodySpan = document.createElement("span");
    bodySpan.className = "post-body";
    bodySpan.textContent = element.body;

    list.appendChild(idSpan);
    list.appendChild(titleSpan);
    list.appendChild(bodySpan);
    postContainer.appendChild(list);
  }

  // Update page indicator
  const totalPages = Math.ceil(todos.length / itemsPerPage);
  document.getElementById("pageIndicator").textContent =
    `Page ${currentPage} of ${totalPages}`;
}

function prevPost() {
  if (currentPage > 1) {
    currentPage--;
    displayPaginated(currentPage);
  }
}

function nextPage() {
  const totalPages = Math.ceil(todos.length / itemsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    displayPaginated(currentPage);
  }
}

// Helper to show success/error messages in the UI
function showMessage(containerId, text, type) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  const msg = document.createElement("div");
  msg.className = type === "success" ? "success-msg" : "error-msg";
  msg.textContent = text;
  container.appendChild(msg);
}

getPosts().finally(() => {
  console.log(todos);
});
