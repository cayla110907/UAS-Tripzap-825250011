import PageHeader from "../../components/shared/PageHeader.jsx";
import PostCard from "../../components/shared/PostCard.jsx";
import Appear from "../../components/Appear.jsx";
import { pageBanners, blogPosts } from "../../content/pageData.js";

// Blog Grid: banner "Our Blog" + grid kartu artikel 3 kolom (tanpa sidebar/filter, sesuai template)
export default function BlogPage() {
  return (
    <>
      <PageHeader title="Our Blog" bannerPicture={pageBanners.blog} breadcrumbTrail={[{ label: "Our Blog" }]} />

      <section className="section">
        <div className="container">
          <div className="blog-grid-wrap">
            <div className="row gx-4 gy-4">
              {blogPosts.map((post, index) => (
                <Appear key={post.slug} delay={(index % 3) * 100} className="col-lg-4 col-md-6">
                  <PostCard post={post} />
                </Appear>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
