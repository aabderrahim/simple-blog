import React, { createContext, useEffect, useState } from "react";

export const ArticleContext = createContext();

export const ArticleProvider = ({ children }) => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/posts?limit=10")
      .then((res) => res.json())
      .then((data) => setArticles(data.posts))
      .catch((err) => console.error("Error loading articles:", err));
  }, []);

  const addArticle = (newArticle) => {
    setArticles([newArticle, ...articles]);
  };

  return (
    <ArticleContext.Provider value={{ articles, addArticle }}>
      {children}
    </ArticleContext.Provider>
  );
};
