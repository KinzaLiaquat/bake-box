function ShopHeader({ cartCount = 0 }) {
  return (
    <header>
      <h1>Bake Box</h1>
      <p>Cart ({cartCount})</p>
    </header>
  );
}

export default ShopHeader;