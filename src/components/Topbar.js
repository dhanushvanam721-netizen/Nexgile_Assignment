import { useState } from "react";

import {
  Search,
  Bell,
  ChevronDown,
  CalendarDays,
  X,
} from "lucide-react";

import { notifications, roles } from "../data/mockData";

export default function Topbar({
  role,
  setRole,
  search,
  setSearch,
}) {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="topbar">
      <div className="breadcrumb">
        <span>Workspace</span>
        <span>/</span>
        <strong>FactoryIQ Portal</strong>
      </div>

      <div className="topbar-right">
        <div className="search-box">
          <Search size={17} />

          <input
            type="text"
            placeholder="Search projects, orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button onClick={() => setSearch("")}>
              <X size={15} />
            </button>
          )}
        </div>

        <button className="date-button">
          <CalendarDays size={16} />
          <span>Dec 2026</span>
        </button>

        <div className="notification-wrapper">
          <button
            className="icon-button notification-button"
            onClick={() =>
              setShowNotifications(!showNotifications)
            }
          >
            <Bell size={19} />
            <span className="notification-dot"></span>
          </button>

          {showNotifications && (
            <div className="notification-panel">
              <div className="notification-heading">
                <strong>Notifications</strong>

                <button
                  onClick={() => setShowNotifications(false)}
                >
                  <X size={16} />
                </button>
              </div>

              {notifications.map((item, index) => (
                <div className="notification-item" key={index}>
                  <strong>{item.title}</strong>
                  <p>{item.message}</p>
                  <small>{item.time}</small>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="role-selector">
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            {roles.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <ChevronDown size={14} />
        </div>

        <div className="user-avatar">DV</div>
      </div>
    </header>
  );
}