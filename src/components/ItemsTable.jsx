export default function ItemsTable({ items, setItems }) {
  const addItem = () => {
    setItems([...items, { desc: "", qty: 1, rate: 0 }]);
  };

  const updateItem = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white p-4 mt-4 rounded shadow">
      <h2 className="font-bold mb-2">Invoice Items</h2>

      {items.map((item, i) => (
        <div key={i} className="grid grid-cols-5 gap-2 mb-2">
          <input
            className="border p-2"
            placeholder="Description"
            onChange={(e) => updateItem(i, "desc", e.target.value)}
          />
          <input
            type="number"
            className="border p-2"
            onChange={(e) => updateItem(i, "qty", +e.target.value)}
          />
          <input
            type="number"
            className="border p-2"
            onChange={(e) => updateItem(i, "rate", +e.target.value)}
          />
          <p className="p-2">
            ₹{item.qty * item.rate || 0}
          </p>
          <button
            className="bg-red-500 text-white rounded"
            onClick={() => removeItem(i)}
          >
            ✕
          </button>
        </div>
      ))}

      <button
        onClick={addItem}
        className="bg-blue-600 text-white px-4 py-2 mt-2"
      >
        + Add Item
      </button>
    </div>
  );
}