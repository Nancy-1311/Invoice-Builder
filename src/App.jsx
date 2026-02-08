import { useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

import YourDetails from "./components/YourDetails";
import ClientDetails from "./components/ClientDetails";
import ItemsTable from "./components/ItemsTable";
import Totals from "./components/Totals";
import InvoicePreview from "./components/InvoicePreview";

export default function App() {
  const [mode, setMode] = useState("edit");

  const [client, setClient] = useState({
    // YOUR / BILLING INFO
    companyName: "",
    companyAddress: "",

    // CLIENT / SHIPPING INFO
    name: "",
    email: "",
    address: "",

    invoiceNo: "INV-001",
    date: "",
  });

  const [items, setItems] = useState([]);
  const [tax, setTax] = useState(18);

  const subtotal = items.reduce(
    (sum, item) => sum + item.qty * item.rate,
    0
  );
  const taxAmount = (subtotal * tax) / 100;
  const total = subtotal + taxAmount;

  // EXPORT PDF
  const exportPDF = () => {
    const invoice = document.getElementById("invoice-preview");

    if (!invoice) {
      alert("Please switch to Preview mode first.");
      return;
    }

    html2canvas(invoice, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, imgHeight);
      pdf.save("invoice.pdf");
    });
  };

  return (
    <>
      {/* HEADER */}
      <div className="text-white text-center py-8">
        <h1 className="text-3xl font-bold">📄 Invoice Builder</h1>
        <p className="opacity-90">
          Create professional invoices with ease
        </p>
      </div>

      {/* MAIN CONTAINER */}
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-6 mb-10">
        {/* TOP BAR */}
        <div className="flex justify-between items-center mb-6">
          {/* TABS */}
          <div className="flex gap-2 bg-gray-100 p-1 rounded-md">
            <button
              onClick={() => setMode("edit")}
              className={`tab ${
                mode === "edit" ? "tab-active" : "tab-inactive"
              }`}
            >
              ✏️ Edit
            </button>
            <button
              onClick={() => setMode("preview")}
              className={`tab ${
                mode === "preview" ? "tab-active" : "tab-inactive"
              }`}
            >
              👁 Preview
            </button>
          </div>

          {/* ACTIONS */}
          <div className="flex gap-2">
            <button
              className="btn btn-success"
              onClick={() => window.print()}
            >
              🖨 Print
            </button>

            <button
              className="btn btn-primary"
              onClick={() => {
                setMode("preview");
                setTimeout(exportPDF, 300);
              }}
            >
              ⬇ Export PDF
            </button>

            <button
              className="btn btn-danger"
              onClick={() => window.location.reload()}
            >
              🔄 Reset
            </button>
          </div>
        </div>

        {/* CONTENT */}
        {mode === "edit" ? (
          <>
            {/* INVOICE INFO */}
            <div className="section-card">
              <h2 className="section-title">Invoice Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  placeholder="Invoice Number"
                  value={client.invoiceNo}
                  onChange={(e) =>
                    setClient({ ...client, invoiceNo: e.target.value })
                  }
                />
                <input
                  type="date"
                  value={client.date}
                  onChange={(e) =>
                    setClient({ ...client, date: e.target.value })
                  }
                />
              </div>
            </div>

            {/* YOUR / BILLING INFO */}
            <YourDetails client={client} setClient={setClient} />

            {/* CLIENT / SHIPPING INFO */}
            <ClientDetails client={client} setClient={setClient} />

            <ItemsTable items={items} setItems={setItems} />
            <Totals
              subtotal={subtotal}
              tax={tax}
              setTax={setTax}
              total={total}
            />
          </>
        ) : (
          <InvoicePreview
            client={client}
            items={items}
            subtotal={subtotal}
            tax={tax}
            taxAmount={taxAmount}
            total={total}
          />
        )}
      </div>
    </>
  );
}
