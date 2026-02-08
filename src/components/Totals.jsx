export default function Totals({ subtotal, tax, setTax, total }) {
  return (
    <div className="bg-white p-4 mt-4 rounded shadow">
      <p>Subtotal: ₹{subtotal}</p>

      <input
        type="number"
        className="border p-2 my-2"
        value={tax}
        onChange={(e) => setTax(+e.target.value)}
      />

      <p className="font-bold">Total: ₹{total}</p>
    </div>
  );
}