import { useState } from "react";

const Integrations = () => {
  const [emailProvider, setEmailProvider] = useState("smtp");
  const [storage, setStorage] = useState("local");
  const [analytics, setAnalytics] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    alert("Integrations saved (demo)");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Integrations</h2>
      <form onSubmit={handleSave} className="space-y-4 max-w-xl">
        <div>
          <label className="block text-sm font-medium mb-1">Email provider</label>
          <select value={emailProvider} onChange={(e) => setEmailProvider(e.target.value)} className="w-full border rounded-lg px-3 py-2">
            <option value="smtp">SMTP</option>
            <option value="sendgrid">SendGrid</option>
            <option value="resend">Resend</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Storage</label>
          <select value={storage} onChange={(e) => setStorage(e.target.value)} className="w-full border rounded-lg px-3 py-2">
            <option value="local">Local</option>
            <option value="imagekit">ImageKit</option>
            <option value="s3">Amazon S3</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Analytics ID</label>
          <input value={analytics} onChange={(e) => setAnalytics(e.target.value)} className="w-full border rounded-lg px-3 py-2" placeholder="G-XXXXXXX" />
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">Save</button>
      </form>
    </div>
  );
};

export default Integrations;


