import { Fragment } from "react";
import { Link } from "react-router-dom";

// items: [{ label, to }] — the last item is rendered as the current page.
const Breadcrumbs = ({ items, style }) => (
  <nav aria-label="Breadcrumb" className="breadcrumbs" style={style}>
    <Link to="/">Home</Link>
    {items.map((item, i) => (
      <Fragment key={item.label}>
        <span className="sep" aria-hidden="true">/</span>
        {i === items.length - 1 || !item.to ? (
          <span className="current" aria-current="page">{item.label}</span>
        ) : (
          <Link to={item.to}>{item.label}</Link>
        )}
      </Fragment>
    ))}
  </nav>
);

export default Breadcrumbs;
