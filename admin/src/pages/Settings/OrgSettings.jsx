import { useState } from "react";

const OrgSettings = () => {
  const [name, setName] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [social, setSocial] = useState({ twitter: "", linkedin: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Organization settings saved (demo)");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Organization Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
        <div>
          <label className="block text-sm font-medium mb-1">Company name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Logo URL</label>
          <input value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Contact email</label>
          <input type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Twitter</label>
            <input value={social.twitter} onChange={(e) => setSocial({ ...social, twitter: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">LinkedIn</label>
            <input value={social.linkedin} onChange={(e) => setSocial({ ...social, linkedin: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
          </div>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">Save changes</button>
      </form>
    </div>
  );
};

export default OrgSettings;


