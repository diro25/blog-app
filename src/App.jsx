import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PostList from "./pages/PostList";
import PostDetail from "./pages/PostDetail";
import NewPost from "./pages/NewPost";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

const STORAGE_KEY = "devblog-new-posts";

const loadSavedPosts = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

function App() {
  const [newPosts, setNewPosts] = useState(loadSavedPosts);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newPosts));
    } catch {
      // storage may be full or blocked; the app still works without saving
    }
  }, [newPosts]);

  const addPost = (post) => {
    setNewPosts((current) => [post, ...current]);
  };

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main" className="container" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<PostList newPosts={newPosts} />} />
          <Route
            path="/posts/:id"
            element={<PostDetail newPosts={newPosts} />}
          />
          <Route path="/new" element={<NewPost onAdd={addPost} />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
