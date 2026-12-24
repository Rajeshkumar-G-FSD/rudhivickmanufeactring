export default function SiteHeader({ active = "" }) {
  return <header className="site-header"><div className="header-inner">
    <a className="brand" href="/" aria-label="Ridhvick Apparels home"><span className="brand-mark">R</span><span className="brand-words"><strong>RIDHVICK</strong><b>APPARELS</b></span></a>
    <nav className="main-nav" aria-label="Main navigation">
      <a href="/">Home</a><a href="/#about">About</a><a href="/#brands">Brands</a><a className={active === "manufacturing" ? "active" : ""} href="/manufacturing">Manufacturing</a><a className={active === "catalogue" ? "active" : ""} href="/catalogue">Catalogue</a><a href="/#sustainability">Sustainability</a><a href="/contact">Contact</a>
    </nav>
  </div></header>;
}
