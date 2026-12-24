
import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import usePageTitle from "../hooks/usePageTitle";

const API_URL = "https://dummyjson.com/posts";
const TOTAL_API_POSTS = 251;

function PostDetail({ newPosts = [] }) {
  const { id } = useParams();
  const postId = Number(id);

  // Find whether this is a post created by the user
  const createdIndex = newPosts.findIndex(
    (item) => item.id === postId
  );

  const createdPost =
    createdIndex >= 0 ? newPosts[createdIndex] : undefined;

  const isCreated = Boolean(createdPost);

  // State management
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);
  const [attempt, setAttempt] = useState(0);

  // Scroll to the top when the post ID changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [postId]);

  // Fetch API posts
  useEffect(() => {
    if (isCreated) return;

    if (!Number.isInteger(postId) || postId < 1) {
      setPost(null);
      setNotFound(true);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const loadPost = async () => {
      setLoading(true);
      setError("");
      setNotFound(false);
      setPost(null);

      try {
        const response = await fetch(`${API_URL}/${postId}`, {
          signal: controller.signal,
        });

        if (response.status === 404) {
          setNotFound(true);
          setLoading(false);
          return;
        }

        if (!response.ok) {
          throw new Error(
            `Could not load the post (status ${response.status}).`
          );
        }

        const data = await response.json();
        setPost(data);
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

    loadPost();

    return () => controller.abort();
  }, [postId, isCreated, attempt]);

  // Choose the post to display
  const shown = createdPost || post;

  usePageTitle(shown ? shown.title : "Post");

  if (loading && !isCreated) {
    return <p role="status">Loading post...</p>;
  }

  if (error) {
    return (
      <div className="message error" role="alert">
        <p>{error}</p>

        <button
          type="button"
          onClick={() => setAttempt((a) => a + 1)}
        >
          Try again
        </button>

        <p>
          <Link to="/">← Back to all posts</Link>
        </p>
      </div>
    );
  }

  if (notFound || !shown) {
    return (
      <div className="message">
        <h1>Post not found</h1>
        <p>We could not find a post with the id "{id}".</p>
        <Link to="/">← Back to all posts</Link>
      </div>
    );
  }

  return (
    <article className="post-detail">
      <Link to="/" className="back-link">
        ← Back to all posts
      </Link>

      <h1>{shown.title}</h1>

      <p className="post-meta">
        {isCreated
          ? `Published by ${shown.author}`
          : `Post #${shown.id} · Author ${shown.userId}`}
      </p>

      {shown.tags && shown.tags.length > 0 && (
        <ul className="tags" aria-label="Tags">
          {shown.tags.map((tag) => (
            <li key={tag}>#{tag}</li>
          ))}
        </ul>
      )}

      <p className="post-body">{shown.body}</p>

      {/* Navigation between posts */}

      {isCreated ? (
        newPosts.length > 1 && (
          <nav className="post-nav" aria-label="More of my posts">

            {createdIndex < newPosts.length - 1 ? (
              <Link to={`/posts/${newPosts[createdIndex + 1].id}`}>
                ← Previous post
              </Link>
            ) : (
              <span />
            )}

            {createdIndex > 0 ? (
              <Link to={`/posts/${newPosts[createdIndex - 1].id}`}>
                Next post →
              </Link>
            ) : (
              <span />
            )}

          </nav>
        )
      ) : (
        <nav className="post-nav" aria-label="More posts">

          {postId > 1 ? (
            <Link to={`/posts/${postId - 1}`}>
              ← Previous post
            </Link>
          ) : (
            <span />
          )}

          {postId < TOTAL_API_POSTS ? (
            <Link to={`/posts/${postId + 1}`}>
              Next post →
            </Link>
          ) : (
            <span />
          )}

        </nav>
      )}

    </article>
  );
}

export default PostDetail;
