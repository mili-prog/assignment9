import { useState } from "react";

function BlogForm({ initialData, onSubmit, buttonText }) {

  const [form, setForm] = useState({
    title: initialData?.title || "",
    author: initialData?.author || "",
    category: initialData?.category || "",
    content: initialData?.content || "",
    image: initialData?.image || "",
    video: initialData?.video || ""
  });

  const wordCount = form.content
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (wordCount > 1000) {
      alert("Maximum 1000 words allowed!");
      return;
    }

    if (wordCount === 0) {
      alert("Blog content is required!");
      return;
    }

    onSubmit(form);
  };

  return (
    <form className="blog-form" onSubmit={handleSubmit}>

      <label>Blog Title</label>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Enter blog title"
        required
      />

      <label>Author Name</label>
      <input
        name="author"
        value={form.author}
        onChange={handleChange}
        placeholder="Enter author name"
        required
      />

      <label>Category</label>
      <input
        name="category"
        value={form.category}
        onChange={handleChange}
        placeholder="Technology, Lifestyle..."
        required
      />

      <label>Blog Content</label>
      <textarea
        name="content"
        value={form.content}
        onChange={handleChange}
        placeholder="Write your blog..."
        rows="8"
        required
      />

      <p className={wordCount > 1000 ? "error" : "word-count"}>
        {wordCount}/1000 words
        {wordCount > 1000 && " - Word limit exceeded!"}
      </p>

      <label>Image URL</label>
      <input
        name="image"
        value={form.image}
        onChange={handleChange}
        placeholder="Paste image URL"
      />

      <label>Video URL</label>
      <input
        name="video"
        value={form.video}
        onChange={handleChange}
        placeholder="Paste YouTube video URL"
      />

      <button
        type="submit"
        disabled={wordCount > 1000}
      >
        {buttonText}
      </button>

    </form>
  );
}

export default BlogForm;