import { Link } from "react-router-dom";
import { blogPosts, blogCategories } from "../../content/pageData.js";
import Picture from "../shared/Picture.jsx";

// Sidebar blog: pencarian (opsional), kategori, artikel terbaru
// Di halaman daftar blog kategori & pencarian aktif; di halaman detail kategori menjadi link ke /blog.
export default function BlogSidebar({ searchTerm, onSearchChange, activeCategory, onCategoryChange }) {
  const recentPosts = blogPosts.slice(0, 3);
  const categoriesWithoutAll = blogCategories.filter((categoryName) => categoryName !== "All");
  const countInCategory = (categoryName) => blogPosts.filter((post) => post.category === categoryName).length;

  return (
    <aside className="blog-sidebar">
      {onSearchChange && (
        <div className="sidebar-widget">
          <h5>Search</h5>
          <div className="sidebar-search">
            <input
              type="search"
              className="form-control contact-input"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(event) => onSearchChange(event.target.value)}
              aria-label="Search articles"
            />
            <i className="fa-solid fa-magnifying-glass" />
          </div>
        </div>
      )}

      <div className="sidebar-widget">
        <h5>Categories</h5>
        <ul className="sidebar-list">
          {categoriesWithoutAll.map((categoryName) => (
            <li key={categoryName}>
              {onCategoryChange ? (
                <button
                  type="button"
                  className={categoryName === activeCategory ? "active" : ""}
                  onClick={() => onCategoryChange(categoryName === activeCategory ? "All" : categoryName)}
                >
                  {categoryName} <span>({countInCategory(categoryName)})</span>
                </button>
              ) : (
                <Link to="/blog">
                  {categoryName} <span>({countInCategory(categoryName)})</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="sidebar-widget">
        <h5>Recent Posts</h5>
        <ul className="sidebar-recent">
          {recentPosts.map((post) => (
            <li key={post.slug}>
              <Link to={`/blog/${post.slug}`} className="sidebar-recent-thumb" aria-label={post.title}>
                <Picture source={post.picture} alt="" />
              </Link>
              <div>
                <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                <small>{post.publishedOn}</small>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
