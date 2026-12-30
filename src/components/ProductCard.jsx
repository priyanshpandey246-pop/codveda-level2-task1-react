function ProductCard({ product }) {
  const priceText = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(product.price);

  return (
    <article className="product-card">
      <img src={product.thumbnail} alt={product.title} loading="lazy" />

      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h2 className="product-title">{product.title}</h2>
        <p className="product-description">{product.description}</p>

        <div className="product-bottom">
          <span className="product-price">{priceText}</span>
          <span className="product-rating">★ {product.rating.toFixed(1)}</span>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;