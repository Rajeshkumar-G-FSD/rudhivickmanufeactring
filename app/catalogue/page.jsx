import fallbackProducts from "../../data/products";
import { createClient } from "@supabase/supabase-js";
import CatalogueClient from "./catalogue-client";

async function loadProducts() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return fallbackProducts.map((p, index) => ({ ...p, id: p.id || `seed-${index}`, brand: "Ridhvick Uniforms", main_category: "School Uniforms", subcategory: ["Knitted", "Knitted", "Knitted", "Knitted", "Woven", "Woven", "Woven", "Woven"][index] || "Knitted", category: ["Polo T-shirts", "Sportswear", "Tracksuits", "House T-shirts", "Uniform Shirts", "Trousers & Skirts", "Blazers", "Pinafores"][index] || "Apparel", image_url: p.image }));
  try {
    const supabase = createClient(url, key);
    const { data, error } = await supabase.from("products").select("id,name,brand,main_category,subcategory,category,description,image_url,sort_order").eq("is_published", true).order("sort_order", { ascending: true });
    if (error) throw error;
    return data || [];
  } catch {
    return fallbackProducts.map((p, index) => ({ ...p, id: p.id || `seed-${index}`, brand: "Ridhvick Uniforms", main_category: "School Uniforms", subcategory: ["Knitted", "Knitted", "Knitted", "Knitted", "Woven", "Woven", "Woven", "Woven"][index] || "Knitted", category: ["Polo T-shirts", "Sportswear", "Tracksuits", "House T-shirts", "Uniform Shirts", "Trousers & Skirts", "Blazers", "Pinafores"][index] || "Apparel", image_url: p.image }));
  }
}

export default async function CataloguePage() {
  const products = await loadProducts();
  return <CatalogueClient products={products} />;
}
