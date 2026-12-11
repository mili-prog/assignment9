import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBlog, updateBlog } from "../api";
import BlogForm from "../components/BlogForm";

function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await getBlog(id);
        setBlog(response.data);
      } catch (err) {
        setError("Blog not found or failed to load.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  const handleUpdate = async (data) => {
    try {
      await updateBlog(id, {
        ...data,
        createdAt: blog.createdAt
      });

      alert("Blog updated successfully!");
      navigate("/");

    } catch (err) {
      alert("Failed to update blog.");
    }
  };

  if (loading) return <p className="message">Loading...</p>;

  if (error) return <p className="error">{error}</p>;

  if (!blog) return null;

  return (
    <div className="form-container">
      <h1>Edit Blog</h1>

      <BlogForm
        initialData={blog}
        onSubmit={handleUpdate}
        buttonText="Update Blog"
      />
    </div>
  );
}

export default EditBlog;