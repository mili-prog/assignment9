import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBlog } from "../api";

function BlogDetails() {
  const { id } = useParams();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await getBlog(id);
        setBlog(response.data);
      } catch (err) {
        setError("Unable to load blog details.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) return <p className="message">Loading...</p>;

  if (error) return <p className="error">{error}</p>;

  if (!blog) return null;

  const videoId = blog.video?.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{11})/
  )?.[1];

  return (
    <div className="details-container">

      <span className="category">
        {blog.category}
      </span>

      <h1>{blog.title}</h1>

      <p className="author">
        By {blog.author} | {blog.createdAt}
      </p>

      {blog.image && (
        <img
          src={blog.image}
          alt={blog.title}
          className="details-image"
        />
      )}

      <div className="blog-content">
        {blog.content}
      </div>

      {videoId && (
        <div className="video-container">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}`}
            title="Blog video"
            allowFullScreen
          />
        </div>
      )}

    </div>
  );
}

export default BlogDetails;