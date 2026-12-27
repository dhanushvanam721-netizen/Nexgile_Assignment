import StatusBadge from "./StatusBadge";

export default function DataTable({
  records,
  columns,
  labels,
}) {
  return (
    <div className="table-responsive">
      <table className="data-table">
        <thead>
          <tr>
            {labels.map((label) => (
              <th key={label}>{label}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {records.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="empty-state"
              >
                No matching records found.
              </td>
            </tr>
          ) : (
            records.map((record, index) => (
              <tr key={record.id || index}>
                {columns.map((column) => (
                  <td key={column}>
                    {[
                      "status",
                      "severity",
                      "priority",
                    ].includes(column) ? (
                      <StatusBadge status={record[column]} />
                    ) : column === "progress" ? (
                      <div className="progress-cell">
                        <div className="progress">
                          <div
                            className="progress-bar"
                            style={{
                              width: `${record[column]}%`,
                            }}
                          ></div>
                        </div>

                        <span>{record[column]}%</span>
                      </div>
                    ) : (
                      record[column] ?? "-"
                    )}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}