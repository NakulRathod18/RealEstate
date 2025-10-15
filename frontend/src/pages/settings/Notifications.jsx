import { useState } from "react";

const Notifications = () => {
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [smsUpdates, setSmsUpdates] = useState(false);
  const [propertyAlerts, setPropertyAlerts] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    // Stub only: integrate API later
    alert("Notification preferences saved (demo)");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Notifications</h2>
      <form onSubmit={handleSave} className="space-y-4 max-w-xl">
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={emailUpdates} onChange={(e) => setEmailUpdates(e.target.checked)} />
          <span>Email updates</span>
        </label>
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={smsUpdates} onChange={(e) => setSmsUpdates(e.target.checked)} />
          <span>SMS updates</span>
        </label>
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={propertyAlerts} onChange={(e) => setPropertyAlerts(e.target.checked)} />
          <span>New property alerts</span>
        </label>
        <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white">Save preferences</button>
      </form>
    </div>
  );
};

export default Notifications;


