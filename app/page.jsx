import products from "../data/products";
import { createClient } from "@supabase/supabase-js";

async function getProducts() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return products;
  try {
    const supabase = createClient(url, anonKey);
    const { data, error } = await supabase
      .from("products")
      .select("id,name,category,description,image_url")
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error || !data) return products;
    return data.map((item) => ({
      ...item,
      image: item.image_url || "/images/classic-polo.jpg"
    }));
  } catch {
    return products;
  }
}


function Brand({ footer = false }) {
  return (
    <a className={`brand ${footer ? "brand-footer" : ""}`} href="#home" aria-label="Ridhvick Uniforms home">
      <span className="brand-mark">R</span>
      <span className="brand-words"><strong>RIDHVICK</strong><b>UNIFORMS</b></span>
    </a>
  );
}

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <a className="product-image" href={`mailto:sales@ridhvickapparels.in?subject=${encodeURIComponent(`Enquiry: ${product.name}`)}`}>
        <img src={product.image} alt={product.name} />
      </a>
      <div className="product-copy">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <a className="text-link" href={`mailto:sales@ridhvickapparels.in?subject=${encodeURIComponent(`Enquiry: ${product.name}`)}`}>Enquire Now <span>→</span></a>
      </div>
    </article>
  );
}

function ProductSection({ title, items, id, allLabel }) {
  return (
    <section className="catalog-section" id={id}>
      <div className="section-heading">
        <div><h2>{title}</h2><span className="green-underline" /></div>
        <a href={`mailto:sales@ridhvickapparels.in?subject=${encodeURIComponent(`Product catalogue enquiry - ${title}`)}`}>{allLabel} <span>→</span></a>
      </div>
      <div className="product-grid">
        {items.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
      {items.length === 0 && <p className="empty-state">Products in this category will be added soon.</p>}
    </section>
  );
}

export default async function Home() {
  const products = await getProducts();
  return (
    <main id="home">
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className="main-nav" aria-label="Main navigation">
            <a className="active" href="#home">Home</a>
            <a href="#knitted">Knitted Range <span className="chevron">⌄</span></a>
            <a href="#woven">Woven Range <span className="chevron">⌄</span></a>
            <a href="/manufacturing">Manufacturing</a>
            <a href="/catalogue">Catalogue</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="header-cta" href="mailto:sales@ridhvickapparels.in"><span className="mail-icon">✉</span> Enquire Now</a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <h1>Uniforms made for<br /><em>everyday excellence.</em></h1>
          <p>Knitted apparel expertise and a complete range of<br className="desktop-break" /> woven uniforms for schools, colleges and institutions.</p>
          <div className="hero-actions">
            <a className="button button-green" href="#knitted"><span className="grid-icon">▦</span> Explore Knitted Range <b>→</b></a>
            <a className="button button-outline" href="#woven"><span className="grid-icon">▦</span> Explore Woven Range <b>→</b></a>
          </div>
        </div>
        <div className="hero-photo"><img src="/images/hero-students.jpg" alt="Students wearing Ridhvick school uniforms" /></div>
      </section>

      <section className="benefits" id="capabilities">
        <div className="benefit"><span className="benefit-icon">❖</span><div><h3>Knitted Fabric<br />Expertise</h3><p>Polos, sportswear and<br />active uniforms</p></div></div>
        <div className="benefit"><span className="benefit-icon">♧</span><div><h3>Comfort-led<br />Design</h3><p>Breathable, flexible<br />and easy to maintain</p></div></div>
        <div className="benefit"><span className="benefit-icon">♢</span><div><h3>Durable<br />Construction</h3><p>Designed for<br />institutional use</p></div></div>
        <div className="benefit"><span className="benefit-icon">▤</span><div><h3>Manufacturing<br />Partner</h3><p>From product development<br />to delivery</p></div></div>
      </section>

      <section className="ranges">
        <div className="intro-heading"><h2>Explore our uniform ranges</h2><span className="green-underline" /><p>Two complementary product divisions. One institutional apparel partner.</p></div>
        <div className="range-grid">
          <a className="range-card knitted-range" href="#knitted">
            <div className="range-copy"><h3>Knitted Range</h3><p>High-performance knitted uniforms designed for comfort, movement and daily wear.</p><span className="button button-green">View Knitted Range <b>→</b></span></div>
            <img src="/images/knitted-range.jpg" alt="Knitted uniform product range" />
          </a>
          <a className="range-card woven-range" href="#woven">
            <div className="range-copy"><h3>Woven Range</h3><p>A complete selection of woven uniforms for a smart, structured and professional look.</p><span className="button button-green">View Woven Range <b>→</b></span></div>
            <img src="/images/woven-range.jpg" alt="Woven uniform product range" />
          </a>
        </div>
      </section>

      <div className="catalog">
        <ProductSection title="Knitted range highlights" items={products.filter((item) => item.category === "knitted")} id="knitted" allLabel="View All Knitted Products" />
        <ProductSection title="Woven uniform categories" items={products.filter((item) => item.category === "woven")} id="woven" allLabel="View All Woven Products" />
      </div>

      <section className="enquiry-banner">
        <div className="school-icon" aria-hidden="true">⌂<span>▥</span></div>
        <div className="enquiry-copy"><h2>Let’s build your uniform programme.</h2><p>Partner with Ridhvick Uniforms for customised, reliable and scalable uniform<br className="desktop-break" /> solutions for schools, colleges and institutions.</p></div>
        <a className="button button-green" href="mailto:sales@ridhvickapparels.in"><span className="mail-icon">✉</span> Start an Enquiry <b>→</b></a>
      </section>

      <footer className="site-footer" id="contact">
        <div className="footer-inner">
          <Brand footer />
          <div className="footer-col"><h3>Quick Links</h3><a href="#home">Home</a><a href="#knitted">Knitted Range</a><a href="#woven">Woven Range</a><a href="/catalogue">Product Catalogue</a><a href="/manufacturing">Manufacturing</a></div>
          <div className="footer-col"><h3>Capabilities</h3><a href="#capabilities">Fabrics &amp; Materials</a><a href="#capabilities">Manufacturing</a><a href="#capabilities">Quality &amp; Compliance</a></div>
          <div className="footer-col contact-col"><h3>Contact Us</h3><a href="tel:+919500111321">⌕ &nbsp; +91 95001 11321</a><a href="mailto:sales@ridhvickapparels.in">✉ &nbsp; sales@ridhvickapparels.in</a><span>⌖ &nbsp; Chennai, Tamil Nadu, India</span></div>
        </div>
      </footer>
    </main>
  );
}
