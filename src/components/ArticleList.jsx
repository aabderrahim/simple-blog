import React, { useContext, useState } from "react";
import { ArticleContext } from "../context/ArticleContext";
import { Link } from "react-router-dom";

export default function ArticleList() {
  const { articles } = useContext(ArticleContext);
  const [visibleArticles, setVisibleArticles] = useState(5);

  const handleShowMore = () => {
    setVisibleArticles(prevCount => prevCount + 5);
  };

  const handleShowLess = () => {
    setVisibleArticles(5);
  };

  const displayedArticles = articles.slice(0, visibleArticles);
  const hasMoreArticles = articles.length > visibleArticles;

  return (
    <div>
      <h1>SimpleBlog</h1>
      <Link to="/new" className="button new-post">Write an Article</Link>
      <div className="articles-feed">
        {displayedArticles.map((post) => (
          <div key={post.id} className="post-card">
            <h3><Link to={`/article/${post.id}`}>{post.title}</Link></h3>
            <p>{post.body.slice(0, 150)}…</p>
            <div className="tags">
              {post.tags?.map((t) => (
                <span key={t} className="tag">#{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      {hasMoreArticles && (
        <button onClick={handleShowMore} className="button plus-articles">
          Plus Articles
        </button>
      )}
      {!hasMoreArticles && articles.length > 5 && (
        <button onClick={handleShowLess} className="button show-less">
          Show Less
        </button>
      )}
    </div>
  );
}