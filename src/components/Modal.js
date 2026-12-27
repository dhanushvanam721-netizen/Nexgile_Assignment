import { useState } from "react";
import { Plus, X } from "lucide-react";

export default function Modal({
  config,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState({});

  const editableColumns = config.columns.filter(
    (column) =>
      column !== "id" &&
      column !== "status" &&
      column !== "progress"
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    const id = `NEW-${Date.now().toString().slice(-6)}`;

    const record = {
      id,
      ...form,
      status: "Open",
    };

    onSave(record);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="custom-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h3>Add New Record</h3>
            <p>Create a record in {config.title}</p>
          </div>

          <button className="icon-button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {editableColumns.map((column) => (
            <div className="form-field" key={column}>
              <label>
                {column.replace(/([A-Z])/g, " $1")}
              </label>

              <input
                type="text"
                required
                placeholder={`Enter ${column}`}
                value={form[column] || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    [column]: e.target.value,
                  })
                }
              />
            </div>
          ))}

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="primary-button">
              <Plus size={16} />
              Create Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}