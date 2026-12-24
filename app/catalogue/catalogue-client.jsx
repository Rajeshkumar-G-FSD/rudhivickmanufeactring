"use client";

import SiteHeader from "../../components-site-header";
import { useMemo, useState } from "react";

const brands = [
  { name: "Ridhvick Uniforms", slug: "ridhvick-uniforms", description: "School & Institutional Apparel", image: "/images/hero-students.jpg", note: "School, college and institutional uniforms" },
  { name: "PARQUE", slug: "parque", description: "Corporate & Formal Wear", image: "/images/formal-shirt.jpg", note: "Polished apparel for professional teams" },
  { name: "WEAVORA", slug: "weavora", description: "Fabrics & Textiles", image: "/images/woven-range.jpg", note: "Woven and knitted fabrics" },
  { name: "VAYRO", slug: "vayro", description: "Sports & Performance Wear", image: "/images/performance-set.jpg", note: "Sportswear and active apparel" },
  { name: "CREWON", slug: "crewon", description: "Corporate & Promotional Wear", image: "/images/house-colour-polo.jpg", note: "Corporate, promotional and industrial T-shirts" }
];

const defaultCategories = {
  "Ridhvick Uniforms": [{ name: "School Uniforms", subs: ["Knitted", "Woven"] }],
  PARQUE: [{ name: "Corporate Wear", subs: ["Formal Shirts", "Corporate Trousers", "Corporate Polos"] }, { name: "Institutional Wear", subs: ["Staff Uniforms", "Front Office Wear"] }],
  WEAVORA: [{ name: "Fabrics & Textiles", subs: ["Woven Fabrics", "Knitted Fabrics", "Performance Fabrics"] }],
  VAYRO: [{ name: "Performance Wear", subs: ["Sports Jerseys", "Running T-shirts", "Track Pants", "Activewear"] }],
  CREWON: [{ name: "Corporate & Promotional Wear", subs: ["Corporate T-shirts", "Printed T-shirts", "Industrial Wear", "Team Uniforms"] }]
};

const fallbackImages = ["/images/classic-polo.jpg", "/images/performance-set.jpg", "/images/tracksuit.jpg", "/images/formal-shirt.jpg", "/images/woven-bottoms.jpg"];
const titleCase = value => String(value || "Collection").replace(/\b\w/g, c => c.toUpperCase());
const slug = value => String(value || "collection").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function ProductCard({ product, index }) {
  const subject = encodeURIComponent(`Product enquiry: ${product.name} – ${product.brand}`);
  return <article className="catalog-v2-product">
    <div className="catalog-v2-product-photo"><img src={product.image_url || fallbackImages[index % fallbackImages.length]} alt={product.name} loading="lazy" /></div>
    <div className="catalog-v2-product-details">
      <h3>{product.name}</h3>
      <p>{product.description || "Contact our team for product specifications and customisation."}</p>
      <div className="catalog-v2-spec"><span>{product.category || product.subcategory || "Apparel"}</span><span>{product.gsm ? `${product.gsm} GSM` : "Made to requirement"}</span></div>
      <div className="catalog-v2-colours"><i/><i/><i/></div>
      <a href={`mailto:sales@ridhvickapparels.in?subject=${subject}`} className="catalog-v2-enquire">Enquire Now <b>→</b></a>
    </div>
  </article>;
}

function subcategoriesFor(category, brandName) {
  const fromProducts = [...new Set(category.items.map(p => (p.subcategory || (brandName === "Ridhvick Uniforms" && ["knitted", "woven"].includes(String(p.category).toLowerCase()) ? p.category : "")).trim()).filter(Boolean))];
  const names = [...new Set([...fromProducts, ...category.subs])];
  return names.map(name => ({ name, items: category.items.filter(p => (p.subcategory || (brandName === "Ridhvick Uniforms" && ["knitted", "woven"].includes(String(p.category).toLowerCase()) ? p.category : "")).trim() === name) }));
}

export default function CatalogueClient({ products }) {
  const [brandName, setBrandName] = useState("");
  const [mainName, setMainName] = useState("");
  const [subName, setSubName] = useState("");
  const [productType, setProductType] = useState("");
  const [size, setSize] = useState("All");
  const [fabric, setFabric] = useState("All");
  const [gsm, setGsm] = useState("All");
  const [colour, setColour] = useState("All");
  const [sort, setSort] = useState("Newest");

  const selectedBrand = brands.find(b => b.name === brandName);
  const brandProducts = useMemo(() => products.filter(p => p.brand === brandName), [products, brandName]);
  const mainCategories = useMemo(() => {
    const existing = [...new Set(brandProducts.map(p => (p.main_category || (brandName === "Ridhvick Uniforms" ? "School Uniforms" : "")).trim()).filter(Boolean))];
    const defaults = defaultCategories[brandName] || [];
    return (existing.length ? existing : defaults.map(x => x.name)).map(name => {
      const items = brandProducts.filter(p => (p.main_category || (brandName === "Ridhvick Uniforms" ? "School Uniforms" : "")).trim() === name);
      const defaultEntry = defaults.find(x => x.name === name);
      return { name, items, subs: defaultEntry?.subs || [] };
    });
  }, [brandProducts, brandName]);
  const activeMain = mainCategories.find(c => c.name === mainName);
  const subcategories = useMemo(() => activeMain ? subcategoriesFor(activeMain, brandName) : [], [activeMain, brandName]);
  const selectedSubcategory = subcategories.find(s => s.name === subName);
  const productTypes = useMemo(() => {
    if (!selectedSubcategory) return [];
    const names = [...new Set(selectedSubcategory.items.map(p => String(p.category || "Other").trim()).filter(Boolean))];
    return names.map(name => ({ name, items: selectedSubcategory.items.filter(p => String(p.category || "Other").trim() === name) }));
  }, [selectedSubcategory]);
  const visibleProducts = useMemo(() => {
    let list = brandProducts.filter(p => (p.main_category || (brandName === "Ridhvick Uniforms" ? "School Uniforms" : "")) === mainName);
    list = list.filter(p => (p.subcategory || (brandName === "Ridhvick Uniforms" && ["knitted", "woven"].includes(String(p.category).toLowerCase()) ? p.category : "")) === subName);
    list = list.filter(p => String(p.category || "Other").trim() === productType);
    if (size !== "All") list = list.filter(p => !p.sizes || String(p.sizes).includes(size));
    if (fabric !== "All") list = list.filter(p => String(p.fabric || "").toLowerCase().includes(fabric.toLowerCase()));
    if (gsm !== "All") list = list.filter(p => String(p.gsm || "") === gsm);
    if (colour !== "All") list = list.filter(p => String(p.colours || p.color || "").toLowerCase().includes(colour.toLowerCase()));
    if (sort === "A–Z") list = [...list].sort((a,b) => a.name.localeCompare(b.name));
    if (sort === "Newest") list = [...list].reverse();
    return list;
  }, [brandProducts, brandName, mainName, subName, productType, size, fabric, gsm, colour, sort]);

  function resetToBrands() { setBrandName(""); setMainName(""); setSubName(""); setProductType(""); }
  function chooseBrand(name) { setBrandName(name); setMainName(""); setSubName(""); setProductType(""); }
  function chooseMain(name, sub) { setMainName(name); setSubName(sub); setProductType(""); }

  return <><SiteHeader active="catalogue"/><main className="catalogue-v2">
    <section className="catalogue-v2-hero"><div><span className="catalogue-v2-kicker">PRODUCT CATALOGUE</span><h1>Explore Our<br/>Apparel Collections</h1><p>Discover our multi-brand range of uniforms, corporate wear, fabrics and performance apparel.</p></div><div className="catalogue-v2-hero-texture" aria-hidden="true" /></section>
    <div className="catalogue-v2-breadcrumb"><button onClick={resetToBrands}>⌂</button><span>Catalogue</span>{selectedBrand && <><b>›</b><button onClick={() => {setMainName("");setSubName("");setProductType("")}}>{selectedBrand.name}</button></>}{mainName && <><b>›</b><button onClick={() => {setSubName("");setProductType("")}}>{mainName}</button></>}{subName && <><b>›</b><button onClick={() => setProductType("")}>{subName}</button></>}{productType && <><b>›</b><span>{productType}</span></>}</div>
    {!selectedBrand ? <section className="catalogue-v2-brands"><div className="catalogue-v2-section-heading"><span>FIVE DISTINCT COLLECTIONS</span><h2>Our Brands</h2><p>Choose a brand to explore its collections.</p></div><div className="catalogue-v2-brand-grid">{brands.map(brand => <button className="catalogue-v2-brand-card" key={brand.slug} onClick={() => chooseBrand(brand.name)}><div className="catalogue-v2-brand-photo"><img src={brand.image} alt="" /></div><div className="catalogue-v2-brand-copy"><h3>{brand.name}</h3><p>{brand.description}</p><span>Explore collection <b>↗</b></span></div></button>)}</div></section> : <>
      <section className="catalogue-v2-brand-banner"><div><span>BRAND COLLECTION</span><h2>{selectedBrand.name}</h2><p>{selectedBrand.description}</p><i/></div><img src={selectedBrand.image} alt={`${selectedBrand.name} collection`} /></section>
      {!mainName ? <section className="catalogue-v2-stage"><div className="catalogue-v2-section-heading"><span>{selectedBrand.name.toUpperCase()}</span><h2>Explore Our {selectedBrand.name === "Ridhvick Uniforms" ? "School Uniform" : "Product"} Collection</h2><p>{selectedBrand.note}</p></div><div className="catalogue-v2-main-grid">{mainCategories.flatMap(category => subcategoriesFor(category, brandName).map(sub => { const image = sub.items.find(p => p.image_url)?.image_url || (selectedBrand.name === "Ridhvick Uniforms" ? (sub.name.toLowerCase() === "knitted" ? "/images/knitted-range.jpg" : "/images/woven-range.jpg") : selectedBrand.image); return <button className="catalogue-v2-main-tile" key={`${category.name}-${sub.name}`} onClick={() => chooseMain(category.name, sub.name)}><img src={image} alt=""/><span className="catalogue-v2-tile-shade"/><span className="catalogue-v2-main-tile-copy"><strong>{category.name} – {sub.name}</strong><small>{sub.items.length ? `${sub.items.length} products` : "Explore collection"}</small><b>→</b></span></button>; }))}</div></section> : !productType ? <section className="catalogue-v2-stage"><div className="catalogue-v2-stage-banner"><div><span>{mainName.toUpperCase()} / {subName.toUpperCase()}</span><h2>{subName} Range</h2><p>Choose a product category to explore the collection.</p></div></div><div className="catalogue-v2-sub-grid">{productTypes.map((type,index) => { const image = type.items.find(p => p.image_url)?.image_url || fallbackImages[index % fallbackImages.length]; return <button className="catalogue-v2-sub-tile" key={type.name} onClick={() => setProductType(type.name)}><div><img src={image} alt=""/><span className="catalogue-v2-sub-icon">↗</span></div><strong>{titleCase(type.name)}</strong><small>{type.items.length} products</small></button>; })}</div>{productTypes.length === 0 && <div className="catalogue-v2-empty"><h3>Product categories are being updated.</h3><p>Our team will add products to this collection soon.</p></div>}</section> : <section className="catalogue-v2-stage"><div className="catalogue-v2-product-heading"><div><span>{mainName.toUpperCase()} / {subName.toUpperCase()} / {productType.toUpperCase()}</span><h2>{titleCase(productType)}</h2><p>Explore our {productType.toLowerCase()} collection.</p></div></div><div className="catalogue-v2-filters"><select value={size} onChange={e=>setSize(e.target.value)}><option value="All">Size: All</option>{["XS","S","M","L","XL","XXL"].map(v=><option key={v}>{v}</option>)}</select><select value={fabric} onChange={e=>setFabric(e.target.value)}><option value="All">Fabric: All</option>{["Cotton","Polyester","Cotton Blend","Dry-Fit"].map(v=><option key={v}>{v}</option>)}</select><select value={gsm} onChange={e=>setGsm(e.target.value)}><option value="All">GSM: All</option>{["140","160","180","200","220"].map(v=><option key={v}>{v}</option>)}</select><select value={colour} onChange={e=>setColour(e.target.value)}><option value="All">Color: All</option>{["Navy","White","Yellow","Blue","Red","Green"].map(v=><option key={v}>{v}</option>)}</select><select className="catalogue-v2-sort" value={sort} onChange={e=>setSort(e.target.value)}><option>Newest</option><option>A–Z</option></select></div>{visibleProducts.length ? <div className="catalogue-v2-products">{visibleProducts.map((product,index)=><ProductCard key={product.id || `${product.name}-${index}`} product={product} index={index}/>)}</div> : <div className="catalogue-v2-empty"><h3>No published products in this product category yet.</h3><p>Products added and published through the admin panel will appear here automatically.</p><a href="mailto:sales@ridhvickapparels.in">Contact our team →</a></div>}</section>}
      <div className="catalogue-v2-back-row"><button onClick={() => productType ? setProductType("") : subName ? setSubName("") : mainName ? setMainName("") : resetToBrands()}>← {productType ? "Back to product categories" : subName ? "Back to brand categories" : mainName ? "Back to main categories" : "All brands"}</button><button onClick={resetToBrands}>Browse all brands</button></div>
    </>}
    <section className="catalogue-v2-footer-cta"><div><span>NEED A CUSTOM REQUIREMENT?</span><h2>Let’s create the right collection for you.</h2><p>Connect with our team for institutional, corporate and bulk apparel enquiries.</p></div><a href="/contact">Talk to our team <b>→</b></a></section>
  </main></>;
}
