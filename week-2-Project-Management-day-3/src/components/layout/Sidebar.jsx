// src/components/layout/Sidebar.jsx
import {
  ClipboardList,
  FileText, HelpCircle,
  LayoutDashboard, Target,
  Users
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "../../assets/logo-img.png";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { title: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/dashboard" },
    { title: "Leads", icon: <Target size={20} />, path: "/leads" },
    { title: "Projects", icon: <ClipboardList size={20} />, path: "/projects" },
    { title: "Team", icon: <Users size={20} />, path: "/team" },
    { title: "Docs", icon: <FileText size={20} />, path: "/docs" },
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <aside className="w-20 h-screen bg-white border-r flex flex-col flex-shrink-0">
      <div className="h-16 flex items-center justify-center border-b">
        <img src={logo} alt="Logo" className="w-7 h-7 object-contain" />
      </div>

      <div className="flex-1 pt-6">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.title}
              onClick={() => handleNavigation(item.path)}
              className={`w-full flex flex-col items-center justify-center py-5 text-xs transition-all
                ${isActive 
                  ? "text-violet-600 border-l-4 border-violet-600 bg-violet-50" 
                  : "text-gray-600 hover:bg-gray-50 hover:text-violet-600"
                }`}
            >
              {item.icon}
              <span className="mt-1">{item.title}</span>
            </button>
          );
        })}
      </div>

      <div className="border-t py-6">
        <button 
          onClick={() => navigate("/help")}
          className="w-full flex flex-col items-center text-xs text-gray-600 hover:text-violet-600 transition-colors"
        >
          <HelpCircle size={20} />
          <span className="mt-1">Help</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;