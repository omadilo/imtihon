import { NavLink } from "react-router-dom";
import { LayoutDashboard, FileText, Plus, LogOut } from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>✎ Blogify</h2>
        <p>Admin Panel</p>
      </div>

      <nav className="sidebar-menu">
        <NavLink to="/admin" end>
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink to="/admin/posts">
          <FileText size={18} />
          Posts
        </NavLink>

        <NavLink to="/admin/create">
          <Plus size={18} />
          Create Post
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/auth";
          }}
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
