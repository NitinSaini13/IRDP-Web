// src/components/layout/Navbar.jsx
import { Bell, Search, X } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import profile from "../../assets/logoo.png";

function Navbar() {
  const navigate = useNavigate();
  const [showSearch, setShowSearch] = useState(false);
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/projects?search=${search}`);
      setShowSearch(false);
      setSearch("");
    }
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-end px-8 flex-shrink-0">
      <div className="flex items-center gap-5">
        {showSearch ? (
          <form onSubmit={handleSearch} className="flex items-center border rounded-lg px-3 py-2 w-72">
            <Search size={18} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 ml-2 outline-none"
              autoFocus
            />
            <button
              type="button"
              onClick={() => {
                setShowSearch(false);
                setSearch("");
              }}
            >
              <X size={18} className="text-gray-500 hover:text-gray-700" />
            </button>
          </form>
        ) : (
          <button onClick={() => setShowSearch(true)} className="hover:text-violet-600 transition-colors">
            <Search size={22} />
          </button>
        )}

        <button className="relative hover:text-violet-600 transition-colors">
          <Bell size={22} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <img
          src={profile}
          alt="Profile"
          className="w-10 h-10 rounded-full object-cover cursor-pointer hover:ring-2 hover:ring-violet-600 transition-all"
        />
      </div>
    </header>
  );
}

export default Navbar;