import { Link } from "react-router-dom";
import Picture from "./Picture.jsx";

// Banner judul halaman dalam + breadcrumb (dipakai semua halaman baru)
// breadcrumbTrail = [{ label, to }] ; item terakhir tanpa "to" = halaman aktif
export default function PageHeader({ title, subtitle, bannerPicture, breadcrumbTrail = [] }) {
  return (
    <section className="page-header">
      <Picture source={bannerPicture} alt="" className="page-header-bg" loading="eager" />
      <div className="page-header-shade" />
      <div className="container page-header-inner">
        <h1>{title}</h1>
        {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
        <nav aria-label="Breadcrumb">
          <ol className="crumb-list">
            <li>
              <Link to="/">Home</Link>
            </li>
            {breadcrumbTrail.map((crumb) => (
              <li key={crumb.label} aria-current={crumb.to ? undefined : "page"}>
                {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : crumb.label}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
