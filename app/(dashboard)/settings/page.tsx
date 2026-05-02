export default function SettingsPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">Settings</h1>

      <div className="max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">
          Profile Settings
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Manage your account information and dashboard preferences.
        </p>

        <form className="mt-6 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Full name
            </label>
            <input
              type="text"
              defaultValue="Atajan"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-gray-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              defaultValue="atajan@example.com"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-gray-400"
            />
          </div>

          <button
            type="button"
            className="rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white hover:bg-gray-800"
          >
            Save changes
          </button>
        </form>
      </div>
    </>
  );
}
