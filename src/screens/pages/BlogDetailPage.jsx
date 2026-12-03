import { Link, useParams } from "react-router-dom";
import PageHeader from "../../components/shared/PageHeader.jsx";
import Picture from "../../components/shared/Picture.jsx";
import PostCard from "../../components/shared/PostCard.jsx";
import BlogSidebar from "../../components/blog/BlogSidebar.jsx";
import Appear from "../../components/Appear.jsx";
import HeadingBlock from "../../components/HeadingBlock.jsx";
import NotFoundPage from "./NotFoundPage.jsx";
import { pageBanners, blogPosts } from "../../content/pageData.js";

const shareIcons = ["fa-facebook-f", "fa-x-twitter", "fa-pinterest-p", "fa-linkedin-in"];

export default function BlogDetailPage() {
  const { postSlug } = useParams();
  const postIndex = blogPosts.findIndex((item) => item.slug === postSlug);
  const post = blogPosts[postIndex];

  if (!post) return <NotFoundPage />;

  const previousPost = blogPosts[postIndex - 1];
  const nextPost = blogPosts[postIndex + 1];
  const relatedPosts = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <>
      <PageHeader
        title="Blog Details"
        bannerPicture={pageBanners.blog}
        breadcrumbTrail={[{ label: "Blog", to: "/blog" }, { label: "Blog Details" }]}
      />

      <section className="section">
        <div className="container">
          <div className="row gy-5">
            <div className="col-lg-8">
              <article className="article">
                <Appear>
                  <div className="detail-photo detail-photo-wide">
                    <Picture source={post.detailPicture} alt={post.title} loading="eager" />
                  </div>
                  <span className="post-tag">{post.category}</span>
                  <h1 className="article-title">{post.title}</h1>
                  <ul className="article-meta">
                    <li><i className="fa-regular fa-user" /> {post.author}</li>
                    <li><i className="fa-regular fa-calendar" /> {post.publishedOn}</li>
                    <li><i className="fa-regular fa-clock" /> {post.readingMinutes} min read</li>
                  </ul>
                </Appear>
                <Appear>
                  <p className="article-lead">{post.excerpt}</p>
                  {post.paragraphs.map((paragraphText) => (
                    <p key={paragraphText} className="dim article-text">{paragraphText}</p>
                  ))}
                  <blockquote className="article-quote">
                    The best part of the trip was not the destination. It was waking up somewhere different every morning.
                  </blockquote>
                </Appear>

                <div className="article-share">
                  <strong>Share:</strong>
                  <div className="social-row">
                    {shareIcons.map((iconName) => (
                      <a key={iconName} href="#" onClick={(event) => event.preventDefault()} aria-label={iconName.replace("fa-", "")}>
                        <i className={`fa-brands ${iconName}`} />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="prev-next">
                  {previousPost ? (
                    <Link to={`/blog/${previousPost.slug}`}><i className="fa-solid fa-arrow-left" /> Previous post</Link>
                  ) : <span />}
                  {nextPost ? (
                    <Link to={`/blog/${nextPost.slug}`}>Next post <i className="fa-solid fa-arrow-right" /></Link>
                  ) : <span />}
                </div>
              </article>

              <div className="related-posts">
                <HeadingBlock script="Keep Reading" title="Related Articles" left />
                <div className="row gy-4">
                  {relatedPosts.map((relatedPost) => (
                    <div key={relatedPost.slug} className="col-md-6">
                      <PostCard post={relatedPost} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <BlogSidebar />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
