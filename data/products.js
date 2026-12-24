// Add, edit or remove products here. Images should be placed in /public/images
// and referenced with a path beginning with /images/.
// category is a display label such as "knitted", "woven", "Polo T-shirts" or "Formal Shirts".
// Admin-managed products are assigned to one of the five brand catalogues.
const products = [
  {
    id: "classic-polo",
    name: "Classic Polo Uniform",
    category: "knitted",
    description: "Premium polo shirts in breathable knitted fabrics for all-day comfort.",
    image: "/images/classic-polo.jpg"
  },
  {
    id: "performance-sports-set",
    name: "Performance Sports Set",
    category: "knitted",
    description: "Lightweight, moisture-wicking sports uniforms for active use.",
    image: "/images/performance-set.jpg"
  },
  {
    id: "school-tracksuit",
    name: "School Tracksuit",
    category: "knitted",
    description: "Durable and comfortable tracksuits for sports and daily activities.",
    image: "/images/tracksuit.jpg"
  },
  {
    id: "house-colour-polo",
    name: "House Colour Polo",
    category: "knitted",
    description: "House T-shirts in vibrant, long-lasting colours for school events and activities.",
    image: "/images/house-colour-polo.jpg"
  },
  {
    id: "formal-uniform-shirt",
    name: "Formal Uniform Shirt",
    category: "woven",
    description: "School and institutional shirts in comfortable, durable woven fabrics.",
    image: "/images/formal-shirt.jpg"
  },
  {
    id: "woven-uniform-bottoms",
    name: "Woven Uniform Bottoms",
    category: "woven",
    description: "Trousers and skirts in sturdy, easy-care fabrics for everyday use.",
    image: "/images/woven-bottoms.jpg"
  },
  {
    id: "school-blazer",
    name: "School Blazer",
    category: "woven",
    description: "Smart and well-structured blazers for a formal and premium look.",
    image: "/images/school-blazer.jpg"
  },
  {
    id: "pinafore",
    name: "Pinafore",
    category: "woven",
    description: "Classic pinafores with a neat fit and comfortable wear.",
    image: "/images/pinafore.jpg"
  }
];

export default products;
