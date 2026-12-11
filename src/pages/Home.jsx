import { useEffect, useState } from "react";
import { getBlogs, deleteBlog } from "../api";
import BlogCard from "../components/BlogCard";

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getBlogs();
      setBlogs(response.data);

    } catch (err) {
      setError("Failed to load blogs. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      await deleteBlog(id);

      setBlogs((prev) =>
        prev.filter((blog) => blog.id !== id)
      );

    } catch (err) {
      setError("Unable to delete blog.");
    }
  };

  const filteredBlogs = blogs.filter((blog) => {
    const keyword = search.toLowerCase();

    return (
      blog.title.toLowerCase().includes(keyword) ||
      blog.content.toLowerCase().includes(keyword) ||
      blog.category.toLowerCase().includes(keyword) ||
      blog.author.toLowerCase().includes(keyword)
    );
  });

  if (loading) {
    return <h2 className="message">Loading blogs...</h2>;
  }

  return (
    <div className="container">

      <section className="hero">
        <h1>Discover Amazing Stories</h1>

        <p>
          Read, write and share your thoughts
          with the world.
        </p>

        <input
          type="text"
          placeholder="Search blogs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </section>

      {error && (
        <p className="error">{error}</p>
      )}

      <h2 className="section-title">
        Latest Blogs
      </h2>

      {filteredBlogs.length === 0 ? (
        <p className="message">
          {blogs.length === 0
            ? "No blogs available. Create your first blog!"
            : "No blogs found for your search."}
        </p>
      ) : (
        <div className="blog-grid">
          {filteredBlogs.map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

    </div>
  );
}

export default Home;