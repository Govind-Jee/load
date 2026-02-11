import { Home, Building2, FileText } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const menuItems = [
  { icon: Home, label: "Dashboard", path: "/dashboard" },
  { icon: Building2, label: "Hostel Booking", path: "/hostel-welcome" },
  { icon: FileText, label: "Hostel Details", path: "/hostel-details" },
];

interface AppSidebarProps {
  open?: boolean;
}

const AppSidebar = ({ open = true }: AppSidebarProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  if (!open) return null;

  return (
    <aside className="w-56 min-h-full bg-card border-r border-border flex-shrink-0">
      {menuItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors text-left ${
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-sidebar-foreground hover:bg-muted"
            }`}
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </aside>
  );
};

export default AppSidebar;
