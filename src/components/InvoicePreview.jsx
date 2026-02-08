export default function InvoicePreview({
  client,
  items,
  subtotal,
  tax,
  taxAmount,
  total,
}) {
  return (
    <div id="invoice-preview" className="bg-white p-10 text-sm">
      {/* HEADER */}
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold text-indigo-600">
          INVOICE
        </h1>
        <div className="text-right text-gray-600">
          <p>Invoice #: {client.invoiceNo}</p>
          <p>Date: {client.date}</p>
        </div>
      </div>

      <hr className="border-indigo-400 mb-6" />

      {/* FROM / BILL TO */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="bg-indigo-50 p-4 rounded">
          <p className="text-xs font-semibold text-indigo-600 mb-1">
            FROM:
          </p>
          <p className="font-medium">
            {client.companyName || "Your Company"}
          </p>
          <p className="text-gray-600">
            {client.companyAddress}
          </p>
        </div>

        <div className="bg-indigo-50 p-4 rounded">
          <p className="text-xs font-semibold text-indigo-600 mb-1">
            BILL TO:
          </p>
          <p className="font-medium">
            {client.name || "Client Name"}
          </p>
          <p className="text-gray-600">
            {client.address}
          </p>
        </div>
      </div>

      {/* ITEMS */}
      <table className="w-full mb-6">
        <thead>
          <tr className="bg-indigo-500 text-white">
            <th className="p-2 text-left">DESCRIPTION</th>
            <th className="p-2 text-center">QTY</th>
            <th className="p-2 text-right">RATE</th>
            <th className="p-2 text-right">AMOUNT</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <td
                colSpan="4"
                className="text-center py-6 text-gray-500"
              >
                No items added yet
              </td>
            </tr>
          ) : (
            items.map((item, i) => (
              <tr key={i} className="border-b">
                <td className="p-2">{item.desc}</td>
                <td className="p-2 text-center">{item.qty}</td>
                <td className="p-2 text-right">₹{item.rate}</td>
                <td className="p-2 text-right">
                  ₹{item.qty * item.rate}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* TOTALS */}
      <div className="flex justify-end">
        <div className="w-1/3 text-right">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax ({tax}%):</span>
            <span>₹{taxAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold border-t mt-2 pt-2">
            <span>Total:</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
