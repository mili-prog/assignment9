import { useNavigate } from "react-router-dom";
import { addBlog } from "../api";
import BlogForm from "../components/BlogForm";

function AddBlog() {
  const navigate = useNavigate();

  const handleAdd = async (data) => {
    try {
      await addBlog({
        ...data,
        createdAt: new Date().toISOString().split("T")[0]
      });

      alert("Blog added successfully!");
      navigate("/");

    } catch (error) {
      alert("Failed to add blog.");
    }
  };

  return (
    <div className="form-container">
      <h1>Create New Blog</h1>

      <BlogForm
        onSubmit={handleAdd}
        buttonText="Publish Blog"
      />
    </div>
  );
}

export default AddBlog;