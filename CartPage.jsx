function CartPage({ cart, updateQuantity, removeFromCart, total }) {
  return (
    <div className="cart-page">
      <h2>Your Shopping Cart</h2>
      {cart.length === 0 ? (
        <p>Cart is empty 😢</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div className="cart-item" key={index}>
              <span>{item.emoji} {item.name}</span>
              <div className="cart-controls">
                <button onClick={() => updateQuantity(index, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(index, item.quantity + 1)}>+</button>
                <button onClick={() => removeFromCart(index)}>🗑️</button>
              </div>
              <span>Rs {item.price * item.quantity}</span>
            </div>
          ))}
          <h3>Total: Rs {total}</h3>
        </>
      )}
    </div>
  )
}

export default CartPage