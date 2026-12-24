"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabase } from "../../../lib/supabase";

const emptyForm = { id: null, name: "", brand: "Ridhvick Uniforms", main_category: "School Uniforms", subcategory: "Knitted", category: "Polo T-shirts", description: "", image_url: "", is_published: true, sort_order: 0 };

export default function ProductAdmin() {
  const router = useRouter();
  const [supabase, setSupabase] = useState(null);
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    let alive = true;
    async function init() {
      try {
        const client = getSupabase();
        const { data: { user: currentUser } } = await client.auth.getUser();
        const allowedEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.toLowerCase();
        if (!currentUser || !allowedEmail || currentUser.email?.toLowerCase() !== allowedEmail) {
          await client.auth.signOut();
          router.replace("/admin/login");
          return;
        }
        if (!alive) return;
        setSupabase(client);
        setUser(currentUser);
        const { data, error } = await client.from("products").select("*").order("brand").order("sort_order").order("created_at", {ascending:false});
        if (error) throw error;
        setProducts(data || []);
      } catch (err) {
        if (alive) setNotice(err.message || "Could not load products.");
      }
    }
    init();
    return () => { alive = false; };
  }, [router]);

  async function refresh() {
    const { data, error } = await supabase.from("products").select("*").order("brand").order("sort_order").order("created_at", {ascending:false});
    if (error) throw error;
    setProducts(data || []);
  }

  function editProduct(product) {
    setForm({ ...emptyForm, ...product });
    setFile(null);
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setForm(emptyForm);
    setFile(null);
  }

  async function saveProduct(event) {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setNotice("");
    try {
      let imageUrl = form.image_url;
      if (file) {
        const safeName = file.name.toLowerCase().replace(/[^a-z0-9.-]/g, "-");
        const path = `${Date.now()}-${safeName}`;
        const { error: uploadError } = await supabase.storage.from("product-images").upload(path, file, { upsert: false });
        if (uploadError) throw uploadError;
        const { data } = supabase.storage.from("product-images").getPublicUrl(path);
        imageUrl = data.publicUrl;
      }
      const record = {
        name: form.name.trim(),
        brand: form.brand,
        main_category: form.main_category.trim(),
        subcategory: form.subcategory.trim(),
        category: form.category.trim(),
        description: form.description.trim(),
        image_url: imageUrl,
        is_published: Boolean(form.is_published),
        sort_order: Number(form.sort_order) || 0
      };
      const result = form.id
        ? await supabase.from("products").update(record).eq("id", form.id)
        : await supabase.from("products").insert(record);
      if (result.error) throw result.error;
      await refresh();
      setNotice(form.id ? "Product updated successfully." : "Product added successfully.");
      resetForm();
    } catch (err) {
      setNotice(err.message || "Unable to save product.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteProduct(product) {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    setBusy(true);
    setNotice("");
    try {
      const { error } = await supabase.from("products").delete().eq("id", product.id);
      if (error) throw error;
      await refresh();
      if (form.id === product.id) resetForm();
      setNotice("Product deleted.");
    } catch (err) {
      setNotice(err.message || "Unable to delete product.");
    } finally {
      setBusy(false);
    }
  }

  async function togglePublish(product) {
    setBusy(true);
    try {
      const { error } = await supabase.from("products").update({ is_published: !product.is_published }).eq("id", product.id);
      if (error) throw error;
      await refresh();
      setNotice(product.is_published ? "Product unpublished." : "Product published.");
    } catch (err) {
      setNotice(err.message || "Unable to update publishing status.");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    if (supabase) await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  const visible = products.filter(p => filter === "all" || p.brand === filter);

  return (
    <main className="admin-dashboard">
      <header className="admin-topbar">
        <a href="/" className="admin-brand">R<span>IDHVICK</span><b> UNIFORMS</b></a>
        <div><span className="admin-user">{user?.email || "Admin"}</span><button className="admin-logout" onClick={logout}>Sign out</button></div>
      </header>
      <div className="admin-content">
        <div className="admin-title-row"><div><p className="admin-eyebrow">CATALOGUE CONTROL</p><h1>Product management</h1><p>Add and manage products shown on your public website.</p></div><a className="admin-view-site" href="/">View website ↗</a></div>
        <section className="admin-panel">
          <h2>{form.id ? "Edit product" : "Add a product"}</h2>
          <form className="product-form" onSubmit={saveProduct}>
            <label>Product name<input required maxLength="100" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="e.g. School Hoodie" /></label>
            <label>Brand catalogue<select value={form.brand} onChange={e=>setForm({...form,brand:e.target.value})}><option>Ridhvick Uniforms</option><option>PARQUE</option><option>WEAVORA</option><option>VAYRO</option><option>CREWON</option></select></label>
            <label>Main category<input required maxLength="80" value={form.main_category} onChange={e=>setForm({...form,main_category:e.target.value})} placeholder="e.g. School Uniforms, Corporate Wear" /></label>
            <label>Subcategory<input required maxLength="80" value={form.subcategory} onChange={e=>setForm({...form,subcategory:e.target.value})} placeholder="e.g. Knitted, Woven, Sportswear" /></label>
            <label>Product category / type<input required maxLength="80" value={form.category} onChange={e=>setForm({...form,category:e.target.value})} placeholder="e.g. Polo T-shirts, Formal Shirts" /></label>
            <label className="full-field">Description<textarea required maxLength="500" rows="3" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Describe the product…" /></label>
            <label className="full-field">Product photograph<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>setFile(e.target.files?.[0] || null)} /><small>JPG, PNG or WebP. Uploading a new image replaces the image on this product.</small></label>
            {form.image_url && <div className="admin-image-preview"><img src={form.image_url} alt="Current product" /><span>Current image</span></div>}
            <label>Display order<input type="number" min="0" value={form.sort_order} onChange={e=>setForm({...form,sort_order:e.target.value})} /></label>
            <label className="publish-check"><input type="checkbox" checked={form.is_published} onChange={e=>setForm({...form,is_published:e.target.checked})} /> Publish on website</label>
            <div className="form-actions full-field"><button className="admin-primary" disabled={busy}>{busy ? "Saving…" : form.id ? "Save changes" : "Add product"}</button>{form.id && <button type="button" className="admin-secondary" onClick={resetForm}>Cancel edit</button>}</div>
          </form>
          {notice && <p className="admin-notice" role="status">{notice}</p>}
        </section>

        <section className="admin-list-section">
          <div className="admin-list-heading"><div><h2>Your products</h2><p>{products.length} product(s) in catalogue</p></div><div className="admin-filters"><button className={filter==="all"?"selected":""} onClick={()=>setFilter("all")}>All</button>{["Ridhvick Uniforms","PARQUE","WEAVORA","VAYRO","CREWON"].map(brand=><button key={brand} className={filter===brand?"selected":""} onClick={()=>setFilter(brand)}>{brand}</button>)}</div></div>
          <div className="admin-product-list">
            {visible.map(product => <article className="admin-product" key={product.id}>
              <img src={product.image_url || "/images/classic-polo.jpg"} alt={product.name} />
              <div className="admin-product-info"><strong>{product.name}</strong><span>{product.brand} · {product.main_category || "Main category not set"} · {product.subcategory || "Subcategory not set"} · {product.category} · {product.is_published ? "Published" : "Draft"}</span><p>{product.description}</p></div>
              <div className="admin-product-actions"><button onClick={()=>editProduct(product)}>Edit</button><button onClick={()=>togglePublish(product)}>{product.is_published ? "Unpublish" : "Publish"}</button><button className="danger" onClick={()=>deleteProduct(product)}>Delete</button></div>
            </article>)}
            {visible.length === 0 && <p className="admin-empty">No products in this filter yet. Add your first product above.</p>}
          </div>
        </section>
      </div>
    </main>
  );
}
