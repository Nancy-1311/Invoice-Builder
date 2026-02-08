export default function YourDetails({ client, setClient }) {
  return (
    <div className="section-card">
      <h2 className="section-title">Your Information</h2>

      <div className="mb-4">
        <label className="block text-sm text-gray-600 mb-1">
          Company Name
        </label>
        <input
          placeholder="Your Company Name"
          value={client.companyName}
          onChange={(e) =>
            setClient({ ...client, companyName: e.target.value })
          }
        />
      </div>

      <div>
        <label className="block text-sm text-gray-600 mb-1">
          Company Address
        </label>
        <textarea
          rows="3"
          placeholder="Company Address"
          value={client.companyAddress}
          onChange={(e) =>
            setClient({ ...client, companyAddress: e.target.value })
          }
        />
      </div>
    </div>
  );
}
