// Función para generar productos de prueba
export function generateProducts(count) {
  const categories = ["Electronics", "Clothing", "Books", "Home", "Sports"];
  const brands = ["Brand A", "Brand B", "Brand C", "Brand D", "Brand E"];
  const names = [
    "Laptop",
    "Smartphone",
    "Headphones",
    "Tablet",
    "Camera",
    "T-Shirt",
    "Jeans",
    "Shoes",
    "Jacket",
    "Hat",
    "Novel",
    "Textbook",
    "Magazine",
    "Comic",
    "Dictionary",
    "Chair",
    "Table",
    "Lamp",
    "Sofa",
    "Bed",
    "Ball",
    "Racket",
    "Ball",
    "Gloves",
    "Helmet",
  ];

  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    name: `${names[index % names.length]} ${index + 1}`,
    price: Math.floor(Math.random() * 1000) + 10,
    category: categories[index % categories.length],
    brand: brands[index % brands.length],
    rating: Math.floor(Math.random() * 5) + 1,
    inStock: Math.random() > 0.1,
  }));
}
