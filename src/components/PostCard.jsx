import { Link } from "react-router-dom";

function PostCard({ post }) {
  const excerpt =
    post.body.length > 100 ? `${post.body.slice(0, 100)}...` : post.body;

  return (
    <article className="post-card">
      <h2>{post.title}</h2>
      <p>{excerpt}</p>
      <Link
        to={`/posts/${post.id}`}
        className="read-more"
        aria-label={`Read post: ${post.title}`}
      >
        Read more →
      </Link>
    </article>
  );
}

export default PostCard;