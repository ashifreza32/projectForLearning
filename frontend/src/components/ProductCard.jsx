function ProductCard({ product }) {
  return (
    <article className="product-card">
      <h2>{product?.name || 'Product Name'}</h2>
      <p>{product?.description || 'Product description goes here.'}</p>
      <span className="product-price">
        {product?.price ? `$${product.price}` : 'Product price'}
      </span>
    </article>
  )
}

export default ProductCard
