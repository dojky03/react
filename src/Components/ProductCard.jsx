export default function ProductCard({ product }) {
    const { name, price, inStock } = product;
  
    return (
      <div style={{
        border: "1px solid #ccc",
        padding: 12,
        borderRadius: 8,
        width: 220,
        boxSizing: "border-box"
      }}>
        <h3>{name}</h3>
        <p>Price: ${price}</p>
        <p>{inStock ? "✅ In stock" : "❌ Out of stock"}</p>
        <button disabled={!inStock}>
          {inStock ? "Buy" : "Notify me"}
        </button>
      </div>
    );
  }
  