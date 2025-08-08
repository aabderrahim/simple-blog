import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArticleContext } from "../context/ArticleContext";

export default function ArticleDetail() {
  const { id } = useParams();
  const { articles } = useContext(ArticleContext);
  const navigate = useNavigate();
  const post = articles.find((p) => p.id.toString() === id);

  if (!post) return <p>Article not found.</p>;

  return (
    <article className="post-detail">
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <div className="tags">
        {post.tags?.map((t) => (
          <span key={t} className="tag">#{t}</span>
        ))}
      </div>
      <button onClick={() => navigate(-1)} className="link">← Back</button>
    </article>
  );
}
