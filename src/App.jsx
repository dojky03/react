import Greeting from "./Components/Greeting.jsx";
import UserCard from "./Components/UserCard.jsx";
import ProductCard from "./Components/ProductCard.jsx";

function App() {
  const name = "dojky";
  const age = 22;

  const users = [
    { id: 1, name: "dojky", age: 22 },
    { id: 2, name: "ghufran", age: 21 },
    { id: 3, name: "rida", age: 20 }
  ];

  const products = [
    { id: 1, name: "Solar Panel A", price: 199, inStock: true },
    { id: 2, name: "Battery B", price: 349, inStock: false },
    { id: 3, name: "Inverter C", price: 129, inStock: true }
  ];

  return (
    <div style={{ padding: 20 }}>
      <h1>🚀 My First React App</h1>

      <section>
        <h2>JSX examples</h2>
        <p>Hello, {name}!</p>
        <p>You are {age} years old.</p>
        <p>{age >= 18 ? "Adult ✅" : "Minor ❌"}</p>
      </section>

      <section>
        <h2>Components</h2>
        <Greeting name="rida" />
        <Greeting name="ghufran" />
      </section>

      <section>
        <h2>Users</h2>
        {users.map(u => (
          <UserCard key={u.id} name={u.name} age={u.age} />
        ))}
      </section>

      <section>
        <h2>Products</h2>
        <div style={{ display: "flex", gap: 12 }}>
          {products.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
