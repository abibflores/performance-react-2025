function ProductCard({ product, onClick }) {
  console.log("Rendering:", product.name);

  return (
    <div onClick={onClick} className="product-card">
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <p>
        {product.category} - {product.brand}
      </p>
    </div>
  );
}

export default ProductCard;
