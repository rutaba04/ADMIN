function Settings() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">
        Settings
      </h1>

      <div className="bg-white p-6 rounded-2xl shadow-lg max-w-md">
        <div className="mb-4">
          <label className="block font-semibold">
            Admin Name
          </label>

          <input
            type="text"
            placeholder="Enter name"
            className="w-full border p-3 rounded-lg mt-2"
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter email"
            className="w-full border p-3 rounded-lg mt-2"
          />
        </div>

        <button className="bg-green-600 text-white px-5 py-2 rounded-lg">
          Save Settings
        </button>
      </div>
    </div>
  );
}

export default Settings;