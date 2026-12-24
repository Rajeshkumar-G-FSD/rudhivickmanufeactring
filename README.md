# Ridhvick Apparels — Manufacturing & Product Catalogue

Next.js 14 website pages for the approved Ridhvick Apparels design, with a Supabase-backed catalogue and private product administration.

## Included pages
- `/manufacturing` — the approved manufacturing page design (kept intact from the previous version), with the shared Ridhvick Apparels header.
- `/catalogue` — four-stage catalogue journey: brand selection → brand collection tiles → product-category tiles → product cards.
- `/admin/login` — private Supabase Auth login.
- `/admin/products` — add, edit, upload, publish/unpublish and delete products across the five approved brands.

## Approved brand list
1. Ridhvick Uniforms
2. PARQUE
3. WEAVORA
4. VAYRO
5. CREWON

REZON is not included.

## Catalogue hierarchy
The catalogue is data-driven. Each product has:
- Brand
- Main category (e.g. School Uniforms, Corporate Wear, Fabrics & Textiles)
- Subcategory (e.g. Knitted, Woven)
- Product category/type (e.g. Polo T-shirts, Sportswear, Uniform Shirts)
- Product name, description, image and publication status

For Ridhvick Uniforms, the expected navigation is School Uniforms → Knitted/Woven → product type → product cards. For the other brands, enter suitable main categories, subcategories and product types in the admin form. Category tiles are generated from the published product data.

## Run locally
1. Install Node.js 18.17+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in the Supabase values.
4. Run `npm run dev` and open `http://localhost:3000`.

## Supabase setup
1. Create a Supabase project.
2. In Supabase → SQL Editor, run `supabase/schema.sql`.
3. Before running the SQL, replace every `admin@example.com` occurrence with the exact email address you will use for the admin account.
4. In Supabase → Authentication → Users, create the admin user with that email and a strong password. Disable public sign-ups.
5. Copy the Project URL and anon/publishable key from Project Settings → API into `.env.local`.
6. Set `NEXT_PUBLIC_ADMIN_EMAIL` to the same admin email.
7. Restart the local server.

The SQL row-level security policies are the actual database access boundary. The frontend email check is only an additional guard. Never put a Supabase service-role key in browser code or a `NEXT_PUBLIC_` variable.

## Manage products
1. Open `/admin/login` and sign in with the Supabase admin account.
2. Open Product Management.
3. Enter product name, brand, main category, subcategory and product category/type.
4. Add a description and upload a product photograph.
5. Choose Publish on website and save.
6. Published products automatically appear in the corresponding catalogue tiles and product list. Unpublished products remain hidden from visitors.

Use consistent category names. Example: `Ridhvick Uniforms / School Uniforms / Knitted / Polo T-shirts / Classic School Polo`.

## Vercel deployment
1. Push this project to a GitHub repository.
2. Import the repository into Vercel as a Next.js project.
3. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_ADMIN_EMAIL` in Vercel Environment Variables.
4. Deploy and test `/manufacturing`, `/catalogue`, `/admin/login` and `/admin/products`.

## Before production
- Replace temporary sample images with approved, high-resolution brand and product photography.
- Replace the admin email placeholder in SQL before executing the schema.
- Test login, image upload, create/edit/delete and publish/unpublish in the Supabase project before switching the live website.
- The product filter controls become useful as you populate product metadata. The current base schema stores product category and description; add metadata columns and admin inputs if you want size, fabric, GSM and colour filters to be data-backed.

## Build status
The project source is packaged for deployment, but a successful `npm run build` and live Supabase integration test have not been confirmed in this environment. Run both before production deployment.
