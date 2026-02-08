export default function ClientDetails({ client, setClient }) {
  return (
    <div className="section-card">
      <h2 className="section-title">Client Information</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Client Name
          </label>
          <input
            placeholder="Client Name"
            value={client.name}
            onChange={(e) =>
              setClient({ ...client, name: e.target.value })
            }
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Client Email
          </label>
          <input
            placeholder="client@email.com"
            value={client.email}
            onChange={(e) =>
              setClient({ ...client, email: e.target.value })
            }
          />
        </div>
      </div>

      <div>
        <label className="block text-sm text-gray-600 mb-1">
          Client Address
        </label>
        <textarea
          rows="3"
          placeholder="Client Address"
          value={client.address}
          onChange={(e) =>
            setClient({ ...client, address: e.target.value })
          }
        />
      </div>
    </div>
  );
}
