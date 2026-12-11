import { Link } from "react-router-dom";

function BlogCard({ blog, onDelete }) {
  return (
    <div className="blog-card">

      {blog.image && (
        <img
          src={blog.image}
          alt={blog.title}
          className="blog-image"
        />
      )}

      <div className="blog-info">

        <span className="category">
          {blog.category}
        </span>

        <h2>{blog.title}</h2>

        <p>
          {blog.content.slice(0, 120)}...
        </p>

        <small>
          By {blog.author} | {blog.createdAt}
        </small>

        <div className="card-actions">

          <Link to={`/blog/${blog.id}`}>
            View
          </Link>

          <Link to={`/edit/${blog.id}`}>
            Edit
          </Link>

          <button
            onClick={() => onDelete(blog.id)}
            className="delete-btn"
          >
            Delete
          </button>

        </div>
      </div>
    </div>
  );
}

export default BlogCard;