import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Calendar, ArrowRight } from "lucide-react";

const CATEGORIES = ["All", "Technology", "Productivity", "Design"];

const POSTS_DATA = [
  {
    id: 1,
    title: "The Future of Web Development",
    excerpt:
      "Exploring the latest trends and technologies shaping the future of web development in 2024.",
    category: "Technology",
    date: "Nov 20, 2025",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "Mastering Productivity",
    excerpt:
      "Proven strategies and tools to boost your productivity and achieve your goals faster.",
    category: "Productivity",
    date: "Nov 18, 2025",
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "Design Principles That Matter",
    excerpt:
      "Essential design principles every creator should know to build stunning user experiences.",
    category: "Design",
    date: "Nov 15, 2025",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    title: "Building Scalable Applications",
    excerpt:
      "Learn how to architect and build applications that can scale to millions of users.",
    category: "Technology",
    date: "Nov 12, 2025",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    title: "The Art of Remote Work",
    excerpt:
      "Tips and best practices for thriving in a remote work environment.",
    category: "Productivity",
    date: "Nov 10, 2025",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    title: "Color Theory in Digital Design",
    excerpt:
      "Understanding how color affects user perception and behavior in digital products.",
    category: "Design",
    date: "Nov 8, 2025",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=80",
  },
];

function Posts() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return POSTS_DATA.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;

      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="explore-posts-page">
      {/* Hero / Search Header */}
      <section className="explore-hero">
        <div className="explore-hero-inner">
          <h1>Explore Our Posts</h1>
          <p>
            Discover amazing content from talented writers across various topics
          </p>

          <div className="search-input-box">
            <Search size={16} className="search-input-icon" />
            <input
              type="text"
              placeholder="Search posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search posts"
            />
          </div>
        </div>
      </section>

      {/* Filter Tabs + Cards */}
      <section className="explore-body">
        <div
          className="category-tabs"
          role="tablist"
          aria-label="Post categories"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`category-tab ${isActive ? "active" : ""}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredPosts.length === 0 ? (
          <div className="no-posts-found">
            No posts match your search or selected category.
          </div>
        ) : (
          <div className="posts-grid">
            {filteredPosts.map((post) => (
              <article key={post.id} className="post-card">
                <div className="post-card-media">
                  <img src={post.image} alt={post.title} />
                  <span className="post-card-badge">{post.category}</span>
                </div>

                <div className="post-card-content">
                  <div className="post-card-date">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>

                  <h2 className="post-card-title">{post.title}</h2>
                  <p className="post-card-excerpt">{post.excerpt}</p>

                  <Link
                    to="/postDetail"
                    state={{ post }}
                    className="post-card-link"
                  >
                    <span>Read more</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Posts;
