import { memo } from "react";

// ✅ memo
const OptimizedProductCard = memo(({ product, onClick }) => {
  console.log("Rendering:", product.name);

  return (
    <div onClick={() => onClick(product.id)} className="product-card">
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <p>
        {product.category} - {product.brand}
      </p>
    </div>
  );
});

OptimizedProductCard.displayName = "OptimizedProductCard";

export default OptimizedProductCard;
