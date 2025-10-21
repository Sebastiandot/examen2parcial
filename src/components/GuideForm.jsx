import React, { useState } from "react";

const initial = {
  order_number: "",
  customer_name: "",
  address: "",
  status: "Pendiente"
};

export default function GuideForm({ onCreate }) {
  const [form, setForm] = useState(initial);
  const [fileName, setFileName] = useState(null);
  const [fileData, setFileData] = useState(null);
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
    reader.onload = (ev) => {
      setFileData(ev.target.result); // base64 dataURL
    };
    reader.readAsDataURL(f);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    await onCreate({
      order_number: form.order_number,
      customer_name: form.customer_name,
      address: form.address,
      status: form.status,
      file_name: fileName,
      file_data: fileData
    });
    setForm(initial);
    setFileName(null);
    setFileData(null);
    // reset file input value
    document.getElementById("fileUpload").value = "";
    setSaving(false);
  }

  return (
    <div className="card">
      <h2>Registrar Guía</h2>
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
          Comprobante (imagen o pdf - opcional)
          <input id="fileUpload" type="file" accept="image/*,.pdf" onChange={handleFile} />
          {fileName && <small className="file-info">Archivo: {fileName}</small>}
        </label>

        <button className="primary" type="submit" disabled={saving}>
          {saving ? "Guardando..." : "Guardar Guía"}
        </button>
      </form>
    </div>
  );
}
