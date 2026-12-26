import React, { useState } from "react";
import { FileText, Layers, TrendingUp, Users } from "lucide-react";

const initialStats = [
  {
    id: 1,
    label: "Total Posts",
    value: "24",
    change: "+12%",
    icon: FileText,
    variant: "blue",
  },
  {
    id: 2,
    label: "Categories",
    value: "6",
    change: "+2",
    icon: Layers,
    variant: "purple",
  },
  {
    id: 3,
    label: "Total Views",
    value: "12.5K",
    change: "+23%",
    icon: TrendingUp,
    variant: "green",
  },
  {
    id: 4,
    label: "Active Users",
    value: "1.2K",
    change: "+8%",
    icon: Users,
    variant: "indigo",
  },
];

const initialPosts = [
  {
    id: 1,
    title: "The Future of Web Development",
    category: "Technology",
    date: "2025-11-20",
    status: "Published",
  },
  {
    id: 2,
    title: "Mastering Productivity",
    category: "Productivity",
    date: "2025-11-18",
    status: "Published",
  },
  {
    id: 3,
    title: "Design Principles That Matter",
    category: "Design",
    date: "2025-11-15",
    status: "Draft",
  },
  {
    id: 4,
    title: "Building Scalable Applications",
    category: "Technology",
    date: "2025-11-12",
    status: "Published",
  },
];

function Dashboardd() {
  const [posts, setPosts] = useState(initialPosts);
  const [editingPost, setEditingPost] = useState(null);

  const handleDelete = (id) => {
    setPosts((prev) => prev.filter((post) => post.id !== id));
    if (editingPost?.id === id) {
      setEditingPost(null);
    }
  };

  const handleEditClick = (post) => {
    setEditingPost({ ...post });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingPost || !editingPost.title.trim()) return;

    setPosts((prev) =>
      prev.map((item) => (item.id === editingPost.id ? editingPost : item)),
    );
    setEditingPost(null);
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back! Here&apos;s an overview of your blog.</p>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        {initialStats.map((stat) => {
          const IconComponent = stat.icon;
          const displayValue =
            stat.label === "Total Posts"
              ? Number(stat.value) - (initialPosts.length - posts.length)
              : stat.value;

          return (
            <div key={stat.id} className="stat-card">
              <div className="stat-card-top">
                <div className={`stat-icon stat-icon--${stat.variant}`}>
                  <IconComponent size={18} />
                </div>
                <span className="stat-change">{stat.change}</span>
              </div>
              <div className="stat-value">{displayValue}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Recent Posts Table */}
      <div className="recent-posts-card">
        <div className="recent-posts-header">
          <h2>Recent Posts</h2>
          <p>Manage and monitor your latest content</p>
        </div>

        <div className="table-wrapper">
          <table className="posts-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Date</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-row">
                    No posts available.
                  </td>
                </tr>
              ) : (
                posts.map((post) => (
                  <tr key={post.id}>
                    <td className="post-title">{post.title}</td>
                    <td>
                      <span className="category-badge">{post.category}</span>
                    </td>
                    <td className="post-date">{post.date}</td>
                    <td>
                      <span
                        className={`status-badge ${
                          post.status === "Published"
                            ? "status-published"
                            : "status-draft"
                        }`}
                      >
                        {post.status}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button
                        type="button"
                        className="action-btn edit-btn"
                        onClick={() => handleEditClick(post)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="action-btn delete-btn"
                        onClick={() => handleDelete(post.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {editingPost && (
        <div className="modal-backdrop" onClick={() => setEditingPost(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Edit Post</h3>
            <form onSubmit={handleSaveEdit} className="edit-form">
              <label className="form-group">
                <span>Title</span>
                <input
                  type="text"
                  value={editingPost.title}
                  onChange={(e) =>
                    setEditingPost({ ...editingPost, title: e.target.value })
                  }
                  required
                />
              </label>

              <label className="form-group">
                <span>Category</span>
                <input
                  type="text"
                  value={editingPost.category}
                  onChange={(e) =>
                    setEditingPost({ ...editingPost, category: e.target.value })
                  }
                  required
                />
              </label>

              <label className="form-group">
                <span>Date</span>
                <input
                  type="date"
                  value={editingPost.date}
                  onChange={(e) =>
                    setEditingPost({ ...editingPost, date: e.target.value })
                  }
                  required
                />
              </label>

              <label className="form-group">
                <span>Status</span>
                <select
                  value={editingPost.status}
                  onChange={(e) =>
                    setEditingPost({ ...editingPost, status: e.target.value })
                  }
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                </select>
              </label>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setEditingPost(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-save">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboardd;
