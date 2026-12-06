function ShoppingCart() {
  let counter = 0;

  const handleAddToCart = () => {
    counter += 1;
    console.log(counter);
  };

  return (
    <div>
      <h2>Shopping Cart</h2>
      <p>Items in the cart: {counter}</p>
      <button onClick={handleAddToCart}>Add</button>
    </div>
  );
}

export default ShoppingCart;
