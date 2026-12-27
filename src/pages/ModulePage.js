import { useMemo } from "react";

import {
  Download,
  Plus,
  FileText,
} from "lucide-react";

import DataTable from "../components/DataTable";
import StatCard from "../components/StatCard";

export default function ModulePage({
  config,
  records,
  search,
  onAdd,
}) {
  const filteredRecords = useMemo(() => {
    return records.filter((record) =>
      Object.values(record).some((value) =>
        String(value).toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [records, search]);

  const exportCSV = () => {
    const headers = config.labels;

    const rows = [
      headers.join(","),
      ...filteredRecords.map((record) =>
        config.columns
          .map((column) => {
            const value = String(record[column] ?? "");
            return `"${value.replace(/"/g, '""')}"`;
          })
          .join(",")
      ),
    ];

    const blob = new Blob([rows.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${config.title.replace(/\s+/g, "-")}.csv`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const moduleStats = config.metrics.map(([title, value]) => ({
    title,
    value,
    description: "Current operational overview",
    color: "blue",
  }));

  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">MANUFACTURING MODULE</div>

          <h2>{config.title}</h2>

          <p>{config.subtitle}</p>
        </div>

        <div className="heading-actions">
          <button
            className="secondary-button"
            onClick={exportCSV}
          >
            <Download size={16} />
            Export CSV
          </button>

          <button className="primary-button" onClick={onAdd}>
            <Plus size={17} />
            Add New
          </button>
        </div>
      </div>

      <div className="module-description">
        <FileText size={20} />
        <span>{config.description}</span>
      </div>

      <div className="stats-grid module-stats">
        {moduleStats.map((item) => (
          <StatCard item={item} key={item.title} />
        ))}
      </div>

      <div className="panel project-panel">
        <div className="panel-header">
          <div>
            <h3>{config.title} Records</h3>

            <p>
              {filteredRecords.length} records available
            </p>
          </div>

          <button
            className="secondary-button"
            onClick={exportCSV}
          >
            <Download size={15} />
            Download
          </button>
        </div>

        <DataTable
          records={filteredRecords}
          columns={config.columns}
          labels={config.labels}
        />
      </div>

      <div className="bottom-info">
        <div>
          <FileText size={16} />
          <span>Module data loaded successfully</span>
        </div>

        <span>FactoryIQ Operations</span>
      </div>
    </>
  );
}