import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ArticleContext } from "../context/ArticleContext";

export default function NewArticleForm() {
  const { addArticle } = useContext(ArticleContext);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return alert("Please fill both fields.");
    addArticle({ id: Date.now(), title, body, tags: [] });
    setShowSuccessMessage(true);
    etTimeout(() => {
      navigate("/");
    }, 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="write-form">
      <h1>Write a Story</h1>
      {showSuccessMessage && (
        <p className="success-message">Your article has been published!</p>
      )}
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        className="form-title"
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Your story..."
        className="form-body"
      />
      <button type="submit" className="button publish">Publish</button>
    </form>
  );
}
