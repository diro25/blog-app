import { useParams } from "react-router-dom";

function PostDetail() {
  const { id } = useParams();

  return <h1>Post number {id}</h1>;
}

export default PostDetail;