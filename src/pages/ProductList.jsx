import { useState } from "react";
import { generateProducts } from "../utils/generateProducts";
import ProductCard from "../components/ProductCard";

function ProductList() {
  const [filter, setFilter] = useState("");
  const [products] = useState(generateProducts(500));

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(filter.toLowerCase())
  );

  const handleClick = (id) => {
    console.log("Product:", id);
  };

  return (
    <div className="page">
      <h1>ProductList - Performance Issues</h1>

      <div>
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Search products..."
          className="search-input"
        />
        <p>
          Filtrando {filtered.length} de {products.length} productos
        </p>
      </div>

      <div className="products-grid">
        {filtered.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onClick={() => handleClick(product.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
