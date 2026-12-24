import SiteHeader from "../../components-site-header";

const process = [
  { n: "01", title: "Fabric sourcing & development", text: "Material selection, fabric specifications, colour matching and sampling aligned to the intended end use.", icon: "◈" },
  { n: "02", title: "Pattern making & cutting", text: "Pattern planning, size specifications, marker preparation and controlled fabric cutting for consistent output.", icon: "✂" },
  { n: "03", title: "Stitching & assembly", text: "Garment construction and assembly across knitted and woven apparel, guided by approved samples and specifications.", icon: "⌁" },
  { n: "04", title: "Finishing & packing", text: "Thread trimming, pressing, folding, size-wise sorting and order-specific packing before dispatch.", icon: "▤" }
];
const capabilities = [
  { title: "Knitted apparel", tags: ["Polo T-shirts", "Sportswear", "Track pants", "Sweatshirts", "Activewear"] },
  { title: "Woven apparel", tags: ["Formal shirts", "Trousers", "Skirts", "Pinafores", "Blazers"] },
  { title: "Institutional programmes", tags: ["School uniforms", "College uniforms", "Corporate uniforms", "Team apparel", "Custom programmes"] }
];

export default function ManufacturingPage() {
  return <><SiteHeader active="manufacturing"/><main className="inner-page manufacturing-page">
    <section className="inner-hero manufacturing-hero">
      <div className="inner-hero-content"><p className="eyebrow">RIDHVICK APPARELS · MANUFACTURING</p><h1>From fabric to finished garment. <em>One accountable partner.</em></h1><p>Apparel manufacturing and uniform solutions for schools, institutions, businesses and brand partners — from product development through production and packing.</p><a href="/contact" className="inner-primary">Discuss a manufacturing requirement <span>→</span></a><div className="hero-proof"><span>KNITTED & WOVEN</span><i/><span>INSTITUTIONAL APPAREL</span><i/><span>B2B PARTNERSHIPS</span></div></div>
      <div className="manufacturing-hero-art"><div className="factory-photo-main"><div className="factory-lines"/><span>APPAREL<br/>MANUFACTURING</span></div><div className="factory-photo-small"><b>01</b><span>DEVELOPMENT<br/>TO DELIVERY</span></div></div>
    </section>
    <section className="manufacturing-intro"><div><p className="eyebrow">OUR APPROACH</p><h2>Manufacturing built around <em>your requirements.</em></h2></div><p>Every institutional apparel programme has its own fabric, fit, colour, quantity and delivery requirements. We work with customers to translate those requirements into clear product specifications and a coordinated manufacturing workflow.</p></section>
    <section className="manufacturing-process"><div className="section-title-dark"><p className="eyebrow">OUR WORKFLOW</p><h2>A connected production process.</h2><p>From the first material decision to the final packed order.</p></div><div className="process-grid">{process.map(item=><article className="process-card" key={item.n}><div className="process-top"><span>{item.n}</span><b>{item.icon}</b></div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>
    <section className="manufacturing-capabilities"><div className="section-title"><p className="eyebrow">WHAT WE MAKE</p><h2>Capabilities across apparel categories.</h2><p>Our manufacturing focus spans knitted and woven products for institutional and commercial requirements.</p></div><div className="capability-grid">{capabilities.map((c,i)=><article className="capability-card" key={c.title}><span className="capability-number">0{i+1}</span><h3>{c.title}</h3><div className="capability-tags">{c.tags.map(tag=><span key={tag}>{tag}</span>)}</div></article>)}</div></section>
    <section className="quality-band"><div><p className="eyebrow">QUALITY THROUGH THE PROCESS</p><h2>Consistency is built into every stage.</h2><p>We focus on checking product specifications, measurements, construction details, appearance and packing requirements against the agreed order brief.</p></div><div className="quality-points"><span>01 <b>Material & shade checks</b></span><span>02 <b>Measurement verification</b></span><span>03 <b>Stitching & construction review</b></span><span>04 <b>Final garment & packing checks</b></span></div></section>
    <section className="manufacturing-cta"><p className="eyebrow">LET’S BUILD YOUR PROGRAMME</p><h2>Have a product brief or bulk requirement?</h2><p>Tell us about the product, estimated quantity, specifications and delivery expectations.</p><a href="/contact" className="inner-primary">Start a manufacturing enquiry <span>→</span></a></section>
    <p className="manufacturing-note">Manufacturing capabilities, production volumes, certifications and lead times should be confirmed with the Ridhvick team before being stated as guaranteed commitments.</p>
  </main></>;
}
