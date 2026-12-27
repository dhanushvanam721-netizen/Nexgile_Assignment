import {
  LayoutDashboard,
  FolderKanban,
  Factory,
  ShieldCheck,
  Truck,
  Wrench,
  MessagesSquare,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { navigation } from "../data/mockData";

const icons = {
  dashboard: LayoutDashboard,
  projects: FolderKanban,
  production: Factory,
  quality: ShieldCheck,
  supply: Truck,
  service: Wrench,
  collaboration: MessagesSquare,
};

export default function Sidebar({
  active,
  setActive,
  collapsed,
  setCollapsed,
}) {
  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="brand">
        <div className="brand-logo">F</div>

        {!collapsed && (
          <div>
            <h5>NEXGILE</h5>
            <span>FactoryIQ</span>
          </div>
        )}
      </div>

      <div className="sidebar-label">
        {!collapsed && "WORKSPACE"}
      </div>

      <nav className="sidebar-nav">
        {navigation.map((item) => {
          const Icon = icons[item.icon];

          return (
            <button
              key={item.id}
              className={`nav-item ${
                active === item.id ? "active" : ""
              }`}
              onClick={() => setActive(item.id)}
              title={collapsed ? item.label : ""}
            >
              <Icon size={19} />
              {!collapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <button className="nav-item">
          <Settings size={19} />
          {!collapsed && <span>Settings</span>}
        </button>

        <button
          className="collapse-button"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? (
            <ChevronRight size={18} />
          ) : (
            <ChevronLeft size={18} />
          )}

          {!collapsed && <span>Collapse sidebar</span>}
        </button>
      </div>

      {!collapsed && (
        <div className="sidebar-footer">
          <div className="footer-avatar">NI</div>

          <div>
            <strong>Nexgile Industries</strong>
            <small>Enterprise Workspace</small>
          </div>
        </div>
      )}
    </aside>
  );
}