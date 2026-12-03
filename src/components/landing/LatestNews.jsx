import Photo from "../Photo.jsx";
import Appear from "../Appear.jsx";
import HeadingBlock from "../HeadingBlock.jsx";
import { headlineNews, sideNews } from "../../content/siteData.js";

export default function LatestNews() {
  return (
    <section className="section bg-gray-soft">
      <div className="container">
        <Appear>
          <HeadingBlock script="Blogs & News" title="Our Latest News Feed" />
        </Appear>
        <div className="row gy-4">
          <Appear dir="left" className="col-lg-6">
            <div className="headline">
              <Photo name={headlineNews.img} />
              <div className="headline-text">
                <span>{headlineNews.tag}</span>
                <h3>{headlineNews.title}</h3>
              </div>
            </div>
          </Appear>

          <div className="col-lg-6">
            <div className="row gy-4">
              {sideNews.map((n, i) => (
                <Appear key={n.title} dir="right" delay={i * 100} className="col-6">
                  <div className="side-news">
                    <Photo name={n.img} />
                    <div className="side-news-body">
                      <small>UNCATEGORIZED</small>
                      <h6>{n.title}</h6>
                    </div>
                  </div>
                </Appear>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
