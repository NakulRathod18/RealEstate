import { useState } from "react";

const AdminNotifications = () => {
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [digestDaily, setDigestDaily] = useState(false);
  const [appointmentAlerts, setAppointmentAlerts] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    alert("Admin notification settings saved (demo)");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Notifications</h2>
      <form onSubmit={handleSave} className="space-y-4 max-w-xl">
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={emailEnabled} onChange={(e) => setEmailEnabled(e.target.checked)} />
          <span>Enable email notifications</span>
        </label>
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={digestDaily} onChange={(e) => setDigestDaily(e.target.checked)} />
          <span>Send daily digest</span>
        </label>
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={appointmentAlerts} onChange={(e) => setAppointmentAlerts(e.target.checked)} />
          <span>Appointment alerts</span>
        </label>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">Save</button>
      </form>
    </div>
  );
};

export default AdminNotifications;


