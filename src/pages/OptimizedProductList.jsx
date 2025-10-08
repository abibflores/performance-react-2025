import { useState, useMemo, useCallback } from "react";
import { generateProducts } from "../utils/generateProducts";
import OptimizedProductCard from "../components/OptimizedProductCard";

// OptimizedApp.tsx
function OptimizedProductList() {
  const [filter, setFilter] = useState("");
  const [products] = useState(generateProducts(500));

  // ✅ useMemo
  const filtered = useMemo(
    () =>
      products.filter((p) =>
        p.name.toLowerCase().includes(filter.toLowerCase())
      ),
    [products, filter]
  );

  // ✅ useCallback
  const handleClick = useCallback((id) => {
    console.log("Product:", id);
  }, []);

  return (
    <div className="page">
      <h1>OptimizedProductList - Performance Optimized</h1>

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
          <OptimizedProductCard
            key={product.id}
            product={product}
            onClick={handleClick}
          />
        ))}
      </div>
    </div>
  );
}

export default OptimizedProductList;
