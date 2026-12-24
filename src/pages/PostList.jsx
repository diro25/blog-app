
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import PostCard from "../components/PostCard";
import usePageTitle from "../hooks/usePageTitle";

const API_URL = "https://dummyjson.com/posts?limit=0";
const PAGE_SIZE = 12;

function PostList({ newPosts = [] }) {
  usePageTitle("Posts");

  const location = useLocation();
  const justPublished = Boolean(location.state?.published);

  const [apiPosts, setApiPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    const controller = new AbortController();

    const loadPosts = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `Could not load posts (status ${response.status}).`
          );
        }

        const data = await response.json();
        setApiPosts(data.posts);
        setLoading(false);
      } catch (err) {
        if (err.name === "AbortError") return;

        setError(
          err instanceof TypeError
            ? "Network problem. Check your connection and try again."
            : err.message
        );

        setLoading(false);
      }
    };

    loadPosts();

    return () => controller.abort();
  }, [attempt]);

  if (loading) {
    return (
      <>
        <h1>All posts</h1>
        <p role="status">Loading posts...</p>
      </>
    );
  }

  if (error) {
    return (
      <>
        <h1>All posts</h1>

        <div className="message error" role="alert">
          <p>{error}</p>

          <button
            type="button"
            onClick={() => setAttempt((a) => a + 1)}
          >
            Try again
          </button>
        </div>
      </>
    );
  }

  const allPosts = [...newPosts, ...apiPosts];

  const search = query.trim().toLowerCase();

  const filtered = allPosts.filter((post) =>
    post.title.toLowerCase().includes(search)
  );

  const visible = filtered.slice(0, visibleCount);

  return (
    <>
      <h1>All posts</h1>

      {justPublished && (
        <p className="message success" role="status">
          Your post was published. It appears first in the list.
        </p>
      )}

      <div className="search-box">
        <label htmlFor="post-search">Search posts</label>

        <input
          id="post-search"
          type="search"
          placeholder="Search by title"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
        />
      </div>

      <p className="result-count" aria-live="polite">
        {filtered.length}{" "}
        {filtered.length === 1 ? "post" : "posts"}
      </p>

      {filtered.length === 0 ? (
        <div className="message">
          <p>No posts found.</p>

          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
            >
              Clear search
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="post-grid">
            {visible.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>

          {visibleCount < filtered.length && (
            <button
              type="button"
              className="load-more"
              onClick={() =>
                setVisibleCount((count) => count + PAGE_SIZE)
              }
            >
              Show more
            </button>
          )}
        </>
      )}
    </>
  );
}

export default PostList;
