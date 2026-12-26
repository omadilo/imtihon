import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, X, CheckCircle2 } from "lucide-react";

const CATEGORIES = [
  "Technology",
  "Productivity",
  "Design",
  "Development",
  "Lifestyle",
];

function CreatePostt() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [imageName, setImageName] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [createdPosts, setCreatedPosts] = useState([]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageName(file.name);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setImagePreview("");
    setImageName("");
  };

  const handlePublish = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      setStatusMessage(
        "Iltimos, Post Title va Content maydonlarini to‘ldiring.",
      );
      return;
    }

    const newPost = {
      id: Date.now(),
      title: title.trim(),
      content: content.trim(),
      category: category || "Uncategorized",
      image: imageName || "No image",
      date: new Date().toISOString().slice(0, 10),
      status: "Published",
    };

    setCreatedPosts((prev) => [newPost, ...prev]);

    // localStorage'ga ham saqlab qo'yamiz (xohlasangiz boshqa sahifalarda o'qish mumkin)
    const saved = JSON.parse(localStorage.getItem("blogify_posts") || "[]");
    localStorage.setItem("blogify_posts", JSON.stringify([newPost, ...saved]));

    setTitle("");
    setContent("");
    setCategory("");
    handleRemoveImage();
    setStatusMessage("Post muvaffaqiyatli chop etildi (Published)!");
  };

  const handleCancel = () => {
    setTitle("");
    setContent("");
    setCategory("");
    handleRemoveImage();
    setStatusMessage("");
    navigate("/admin");
  };

  return (
    <div className="create-post-page">
      <div className="create-post-header">
        <h1>Create New Post</h1>
        <p>Fill in the details to create a new blog post</p>
      </div>

      {statusMessage && (
        <div className="create-post-alert">
          <CheckCircle2 size={18} />
          <span>{statusMessage}</span>
        </div>
      )}

      <form className="create-post-grid" onSubmit={handlePublish}>
        {/* Chap asosiy forma */}
        <div className="create-post-main-card">
          <div className="cp-field">
            <label htmlFor="post-title">Post Title</label>
            <input
              id="post-title"
              type="text"
              placeholder="Enter post title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="cp-field">
            <label htmlFor="post-content">Content</label>
            <textarea
              id="post-content"
              rows={9}
              placeholder="Write your post content here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
        </div>

        {/* O'ng sozlamalar va rasm bloki */}
        <div className="create-post-side-column">
          <div className="create-post-side-card">
            <h2>Post Settings</h2>
            <div className="cp-field">
              <label htmlFor="post-category">Category</label>
              <select
                id="post-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Select category</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="create-post-side-card">
            <h2>Featured Image</h2>

            {imagePreview ? (
              <div className="image-preview-box">
                <img src={imagePreview} alt="Featured preview" />
                <button
                  type="button"
                  className="remove-image-btn"
                  onClick={handleRemoveImage}
                  title="Rasmni o‘chirish"
                >
                  <X size={16} />
                </button>
                <p className="image-filename">{imageName}</p>
              </div>
            ) : (
              <label htmlFor="featured-image-input" className="upload-dropzone">
                <Upload size={22} className="upload-icon" />
                <span className="upload-title">
                  Click to upload or drag and drop
                </span>
                <span className="upload-hint">PNG, JPG, GIF up to 5MB</span>
                <input
                  id="featured-image-input"
                  type="file"
                  accept="image/png,image/jpeg,image/gif,image/webp"
                  onChange={handleImageChange}
                  hidden
                />
              </label>
            )}
          </div>

          <div className="create-post-actions">
            <button type="submit" className="btn-publish">
              Publish Post
            </button>
            <button
              type="button"
              className="btn-cancel-post"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </div>
      </form>

      {/* Yangi yaratilgan postlar ro'yxati */}
      {createdPosts.length > 0 && (
        <div className="created-posts-box">
          <h3>Recently Created Posts</h3>
          <ul className="created-posts-list">
            {createdPosts.map((item) => (
              <li key={item.id} className="created-post-item">
                <div>
                  <strong>{item.title}</strong>
                  <span className="cp-meta">
                    {item.category} • {item.date}
                  </span>
                </div>
                <span className="cp-badge">{item.status}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default CreatePostt;
