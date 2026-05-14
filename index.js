const url = "https://jsonplaceholder.typicode.com/posts";

// Get all post
// Add pagination later
let todos = [];
async function getPosts() {
  try {
    todos = await fetch(url)
      .then((res) => res.json())
      .then((res) => {
        const postContainer = document.getElementById("postList");
        // show first ten
        const firstTen = res.slice(0, 10);
        for (const element of firstTen) {
          const list = document.createElement("li");
          const listText = document.createTextNode(
            element.id + " - " + element.title + " - " + element.body,
          );
          list.appendChild(listText); // set id for each later
          postContainer.appendChild(list);
        }
        return res;
      });
  } catch (error) {
    console.log(error);
  }
}

// Get single post
async function getSinglePost() {
  const id = document.getElementById("singlePostId").value;

  console.log(id);
  try {
    const todo = fetch(`${url}/${id}`)
      .then((res) => res.json())
      .then((res) => {
        const postContainer = document.getElementById("singlePost");
        const post = document.createElement("p");
        const text = document.createTextNode(res.title + " - " + res.body);
        post.appendChild(text);
        postContainer.appendChild(post);
      });
  } catch (error) {
    console.log(error);
  }
}

// Create post
async function createPost() {
  const title = document.getElementById("titleValue").value;
  const body = document.getElementById("bodyValue").value;
  try {
    const todo = fetch(url, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({
        title: title,
        body: body,
      }),
    })
      .then((res) => res.json())
      .then((res) => {
        const postContainer = document.getElementById("createdPostContainer");
        const post = document.createElement("p");
        const text = document.createTextNode(res.title + " - " + res.body);
        post.appendChild(text);
        postContainer.appendChild(post);
      });
  } catch (error) {
    console.log(error);
  }
}

// Update post
async function updatePost(data, id) {
  try {
    const todo = fetch(`${url}/${id}`, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      method: "PATCH",
      body: JSON.stringify({
        title: data.title,
        body: data.body,
      }),
    })
      .then((res) => res.json())
      .then((res) => console.log(res));
  } catch (error) {
    console.log(error);
  }
}

// Delete single Post
async function deletePost() {
  const id = document.getElementById("deleteId").value;
  try {
    const todo = fetch(`${url}/${id}`, {
      method: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((res) => {
        console.log("Success", res);
        alert("Successfully deleted");
      });
  } catch (error) {
    console.log(error);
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
    const listText = document.createTextNode(
      element.id + " - " + element.title + " - " + element.body,
    );
    list.appendChild(listText); // set id for each later
    postContainer.appendChild(list);
  }
}

function prevPost() {
  if (currentPage > 1) {
    currentPage--;
    displayPaginated(currentPage);
  }
}

function nextPage() {
  let totalPages = todos.length / itemsPerPage;
  if (currentPage < totalPages) currentPage++;
  displayPaginated(currentPage);
}

// createPost({
//   title: "Testing",
//   body: "Testing",
// });

// getSinglePost(1)

// updatePost({ body: "Testing" }, 1);

// deletePost(1);

getPosts().finally(() => {
  console.log(todos);
});
