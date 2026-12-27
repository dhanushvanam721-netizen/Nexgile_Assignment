import { useState } from "react";
import './styles.css'
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Modal from "./components/Modal";

import Dashboard from "./pages/Dashboard";
import ModulePage from "./pages/ModulePage";

import { moduleConfig } from "./data/mockData";

export default function App() {
  const [activeModule, setActiveModule] = useState("dashboard");

  const [collapsed, setCollapsed] = useState(false);

  const [role, setRole] = useState("Admin");

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [extraRecords, setExtraRecords] = useState({});

  const handleNavigation = (id) => {
    setActiveModule(id);
    setSearch("");
    setShowModal(false);
  };

  const handleAddRecord = (record) => {
    setExtraRecords((previous) => ({
      ...previous,
      [activeModule]: [
        ...(previous[activeModule] || []),
        record,
      ],
    }));
  };

  const currentConfig = moduleConfig[activeModule];

  const currentRecords = currentConfig
    ? [
        ...currentConfig.records,
        ...(extraRecords[activeModule] || []),
      ]
    : [];

  return (
    <div className="app-shell">
      <Sidebar
        active={activeModule}
        setActive={handleNavigation}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      <main
        className={`main-area ${
          collapsed ? "expanded" : ""
        }`}
      >
        <Topbar
          role={role}
          setRole={setRole}
          search={search}
          setSearch={setSearch}
        />

        <div className="content-area">
          {activeModule === "dashboard" ? (
            <Dashboard
              search={search}
              role={role}
              onOpenModule={handleNavigation}
            />
          ) : (
            <ModulePage
              config={currentConfig}
              records={currentRecords}
              search={search}
              onAdd={() => setShowModal(true)}
            />
          )}
        </div>
      </main>

      {showModal && currentConfig && (
        <Modal
          config={currentConfig}
          onClose={() => setShowModal(false)}
          onSave={handleAddRecord}
        />
      )}
    </div>
  );
}