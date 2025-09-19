export default function UserCard({ name, age }) {
    return (
      <div style={{ border: "1px solid #ddd", padding: 8, marginBottom: 6 }}>
        <h4>{name}</h4>
        <p>Age: {age}</p>
      </div>
    );
  }

  