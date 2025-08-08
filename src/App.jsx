import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ArticleList from "./components/ArticleList";
import ArticleDetail from "./components/ArticleDetail";
import NewArticleForm from "./components/NewArticleForm";
import Contact from "./components/Contact";
import About from "./components/About";
import Header from "./components/Header";
import "./App.css";

const App = () => (
  <Router>
    <div className="container">
      <Header />
      <Routes>
        <Route path="/" element={<ArticleList />} />
        <Route path="/article/:id" element={<ArticleDetail />} />
        <Route path="/new" element={<NewArticleForm />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  </Router>
);

export default App;
