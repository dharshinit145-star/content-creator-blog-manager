import React, { useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("Draft");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSubmit = () => {
    if (!title || !content) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      setPosts(
        posts.map((post) =>
          post.id === editId
            ? { ...post, title, content, status }
            : post
        )
      );
      setEditId(null);
    } else {
      const newPost = {
        id: Date.now(),
        title,
        content,
        status,
      };

      setPosts([...posts, newPost]);
    }

    setTitle("");
    setContent("");
    setStatus("Draft");
  };

  const editPost = (post) => {
    setEditId(post.id);
    setTitle(post.title);
    setContent(post.content);
    setStatus(post.status);
  };

  const deletePost = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Content Creator Blog Manager</h1>

      <input
        className="search"
        type="text"
        placeholder="Search Posts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="form">
        <input
          type="text"
          placeholder="Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          rows="5"
          placeholder="Write your blog content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Draft">Draft</option>
          <option value="Published">Published</option>
        </select>

        <button onClick={handleSubmit}>
          {editId ? "Update Post" : "Create Post"}
        </button>
      </div>

      <div className="posts">
        {filteredPosts.length === 0 ? (
          <p>No Posts Found</p>
        ) : (
          filteredPosts.map((post) => (
            <div className="card" key={post.id}>
              <h2>{post.title}</h2>

              <span className="status">
                Status: {post.status}
              </span>

              <p>{post.content}</p>

              <div className="btn-group">
                <button onClick={() => editPost(post)}>
                  Edit
                </button>

                <button onClick={() => deletePost(post.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;