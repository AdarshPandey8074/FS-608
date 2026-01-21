import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
  });

  const [expenses, setExpenses] = useState([]);
  const [filterText, setFilterText] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addExpense = (e) => {
    e.preventDefault();

    const { title, amount, category } = formData;

    if (!title || !amount || !category) {
      alert("Oops! You forgot something 😅");
      return;
    }

    const newExpense = {
      id: Date.now(),
      title,
      amount: parseFloat(amount),
      category,
    };

    setExpenses((prev) => [...prev, newExpense]);

    setFormData({
      title: "",
      amount: "",
      category: "",
    });
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const filteredExpenses = expenses.filter(
    (e) =>
      e.title.toLowerCase().includes(filterText.toLowerCase()) ||
      e.category.toLowerCase().includes(filterText.toLowerCase())
  );

  const totalAmount = filteredExpenses.reduce(
    (sum, e) => sum + e.amount,
    0
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#1e1e1e",
        color: "white",
      }}
    >
      <div
        style={{
          width: "450px",
          padding: "30px",
          borderRadius: "14px",
          background: "#2a2a2a",
          boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: 20 }}>
          Adarsh Personal Expense Tracker
        </h1>

        <form onSubmit={addExpense}>
          <input
            type="text"
            name="title"
            placeholder="What did you spend on?"
            value={formData.title}
            onChange={handleChange}
            style={{
              marginBottom: 12,
              padding: 10,
              width: "100%",
              borderRadius: 6,
            }}
          />

          <input
            type="number"
            name="amount"
            placeholder="How much?"
            value={formData.amount}
            onChange={handleChange}
            style={{
              marginBottom: 12,
              padding: 10,
              width: "100%",
              borderRadius: 6,
            }}
          />

          <input
            type="text"
            name="category"
            placeholder="Category (Food, Travel...)"
            value={formData.category}
            onChange={handleChange}
            style={{
              marginBottom: 14,
              padding: 10,
              width: "100%",
              borderRadius: 6,
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 16,
            }}
          >
            Add Expense
          </button>
        </form>

        <hr style={{ margin: "20px 0" }} />

        <input
          type="text"
          placeholder="Filter by title or category..."
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          style={{
            marginBottom: 12,
            padding: 10,
            width: "100%",
            borderRadius: 6,
          }}
        />

        <h2>Expenses</h2>

        {filteredExpenses.length === 0 ? (
          <p>No matching expenses found.</p>
        ) : (
          <ul style={{ paddingLeft: 18 }}>
            {filteredExpenses.map((e) => (
              <li key={e.id} style={{ marginBottom: 8 }}>
                {e.title} — ₹{e.amount.toFixed(2)} — {e.category}
                <button
                  onClick={() => deleteExpense(e.id)}
                  style={{
                    marginLeft: 10,
                    background: "red",
                    color: "white",
                    border: "none",
                    padding: "4px 10px",
                    borderRadius: 6,
                    cursor: "pointer",
                  }}
                >
                  X
                </button>
              </li>
            ))}
          </ul>
        )}

        <h3 style={{ marginTop: 16, textAlign: "right" }}>
          Total Spent: ₹{totalAmount.toFixed(2)}
        </h3>
      </div>
    </div>
  );
}

export default App;
