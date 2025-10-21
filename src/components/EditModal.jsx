import React, { useState } from "react";
import db from "../db";

export default function EditModal({ guide, onClose, onSave }) {
  const [form, setForm] = useState({
    order_number: guide.order_number,
    customer_name: guide.customer_name,
    address: guide.address,
    status: guide.status
  });
  const [fileName, setFileName] = useState(guide.file_name || null);
  const [fileData, setFileData] = useState(guide.file_data || null);
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleFile(e) {
    const f = e.target.files[0];
    if (!f) {
      setFileName(null);
      setFileData(null);
      return;
    }
    setFileName(f.name);
    const reader = new FileReader();
    reader.onload = ev => setFileData(ev.target.result);
    reader.readAsDataURL(f);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    await onSave(guide.id, {
      ...form,
      file_name: fileName,
      file_data: fileData
    });
    setSaving(false);
  }

  function renderPreview() {
    if (!fileData) return <p className="muted">No hay comprobante</p>;
    if (fileData.startsWith("data:application/pdf")) {
      return (
        <iframe title="pdf-preview" src={fileData} style={{ width: "100%", height: 300 }} />
      );
    }
    // imagen
    return <img alt="comprobante" src={fileData} style={{ maxWidth: "100%", height: "auto", borderRadius: 6 }} />;
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Editar Guía #{guide.id}</h3>
          <button className="close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <label>
            Nº Pedido
            <input name="order_number" value={form.order_number} onChange={handleChange} required />
          </label>

          <label>
            Cliente
            <input name="customer_name" value={form.customer_name} onChange={handleChange} required />
          </label>

          <label>
            Dirección
            <input name="address" value={form.address} onChange={handleChange} required />
          </label>

          <label>
            Estado
            <select name="status" value={form.status} onChange={handleChange}>
              <option>Pendiente</option>
              <option>En tránsito</option>
              <option>Entregado</option>
              <option>Devuelto</option>
            </select>
          </label>

          <label>
            Reemplazar comprobante (opcional)
            <input type="file" accept="image/*,.pdf" onChange={handleFile} />
            {fileName && <small className="file-info">Nuevo: {fileName}</small>}
          </label>

          <div className="preview-box">
            <strong>Previsualización:</strong>
            <div className="preview-content">
              {renderPreview()}
            </div>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button className="primary" type="submit" disabled={saving}>
              {saving ? "Guardando..." : "Guardar cambios"}
            </button>
            <button type="button" className="btn" onClick={onClose}>Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  );
}
