function ProductCard({ name, price, emoji, onAdd }) {
  return (
    <div className="card">
      <div className="card-emoji">{emoji}</div>
      <h2>{name}</h2>
      <p>Rs {price}</p>
      <button onClick={onAdd}>Add to Cart</button>
    </div>
  )
}

export default ProductCard