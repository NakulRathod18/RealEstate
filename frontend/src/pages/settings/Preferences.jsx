import { useState } from "react";

const Preferences = () => {
  const [language, setLanguage] = useState("en");
  const [currency, setCurrency] = useState("USD");
  const [units, setUnits] = useState("metric");
  const [theme, setTheme] = useState("light");

  const handleSave = (e) => {
    e.preventDefault();
    // Stub only: integrate API later
    alert("Preferences saved (demo)");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Preferences</h2>
      <form onSubmit={handleSave} className="space-y-4 max-w-xl">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
          <select value={language} onChange={(e) => setLanguage(e.target.value)} className="w-full border rounded-lg px-3 py-2">
            <option value="en">English</option>
            <option value="es">Spanish</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="w-full border rounded-lg px-3 py-2">
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="INR">INR</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Measurement units</label>
          <select value={units} onChange={(e) => setUnits(e.target.value)} className="w-full border rounded-lg px-3 py-2">
            <option value="metric">Metric (m², km)</option>
            <option value="imperial">Imperial (ft², mi)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Theme</label>
          <select value={theme} onChange={(e) => setTheme(e.target.value)} className="w-full border rounded-lg px-3 py-2">
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System</option>
          </select>
        </div>
        <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white">Save preferences</button>
      </form>
    </div>
  );
};

export default Preferences;


