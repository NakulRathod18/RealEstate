import { NavLink, Outlet } from "react-router-dom";

const tabs = [
  { to: "/settings/org", label: "Organization" },
  { to: "/settings/users", label: "Users & Roles" },
  { to: "/settings/notifications", label: "Notifications" },
  { to: "/settings/integrations", label: "Integrations" },
];

const AdminSettingsLayout = () => {
  return (
    <div className="min-h-screen pt-24 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Admin Settings</h1>
          <p className="text-gray-600">Configure platform-wide options</p>
        </div>

        <div className="mb-6 border-b">
          <nav className="flex gap-4 overflow-x-auto">
            {tabs.map((t) => (
              <NavLink
                key={t.to}
                to={t.to}
                className={({ isActive }) => `px-3 py-2 -mb-px border-b-2 text-sm font-medium transition-colors ${
                  isActive ? "border-blue-600 text-blue-700" : "border-transparent text-gray-600 hover:text-blue-600"
                }`}
              >
                {t.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="bg-white border rounded-xl shadow-sm">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminSettingsLayout;


