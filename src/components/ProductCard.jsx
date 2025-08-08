

export default function ProductCard({ product, onView }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="info">
        <h3>{product.name}</h3>
        <p>${product.price.toFixed(2)}</p>
        <button onClick={onView}>View</button>
      </div>
    </div>
  );
}
