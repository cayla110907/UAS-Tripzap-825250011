import { Link } from "react-router-dom";
import Picture from "./Picture.jsx";

// Judul dipotong di batas kata lalu diberi "..." seperti di template
const shortenTitle = (title, maxLength = 42) => {
  if (title.length <= maxLength) return `${title}...`;
  const cutPoint = title.lastIndexOf(" ", maxLength);
  return `${title.slice(0, cutPoint > 0 ? cutPoint : maxLength)}...`;
};

// Kartu artikel gaya template: foto, nama penulis, judul serif, tautan Read More
export default function PostCard({ post }) {
  return (
    <article className="blog-card">
      <Link to={`/blog/${post.slug}`} className="blog-card-photo" aria-label={post.title}>
        <Picture source={post.picture} alt={post.title} />
      </Link>
      <div className="blog-card-body">
        <span className="blog-card-author">tripzap</span>
        <h5>
          <Link to={`/blog/${post.slug}`}>{shortenTitle(post.title)}</Link>
        </h5>
        <Link to={`/blog/${post.slug}`} className="blog-card-more">
          Read More <i className="fa-solid fa-arrow-right-long" />
        </Link>
      </div>
    </article>
  );
}
