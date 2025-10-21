import React, { useEffect, useState } from "react";
import db from "../db";
import GuideForm from "./GuideForm";
import GuideList from "./GuideList";
import EditModal from "./EditModal";

export default function GuidesManager() {
  const [guides, setGuides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);

  async function loadGuides() {
    setLoading(true);
    const all = await db.getAllGuides();
    setGuides(all);
    setLoading(false);
  }

  useEffect(() => {
  // db.initDB(); // ya no necesario con localStorage
  loadGuides();
}, []);


  async function handleCreate(data) {
    await db.addGuide(data);
    await loadGuides();
  }

  async function handleDelete(id) {
    if (!window.confirm("Eliminar guía?")) return;
    await db.deleteGuide(id);
    await loadGuides();
  }

  async function handleEditOpen(id) {
    const g = await db.getGuideById(id);
    setEditing(g);
  }

  async function handleUpdate(id, payload) {
    await db.updateGuide(id, payload);
    setEditing(null);
    await loadGuides();
  }

  return (
    <div className="container">
      <section className="left">
        <GuideForm onCreate={handleCreate} />
      </section>

      <section className="right">
        <div className="list-header">
          <h2>Guías registradas</h2>
          <button className="refresh-btn" onClick={loadGuides}>Actualizar</button>
        </div>

        {loading ? <p>Cargando...</p> :
          <GuideList
            guides={guides}
            onDelete={handleDelete}
            onEdit={handleEditOpen}
          />
        }
      </section>

      {editing && (
        <EditModal
          guide={editing}
          onClose={() => setEditing(null)}
          onSave={handleUpdate}
        />
      )}
    </div>
  );
}
