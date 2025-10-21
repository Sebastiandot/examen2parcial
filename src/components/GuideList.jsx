import React from "react";

export default function GuideList({ guides, onDelete, onEdit }) {
  if (!guides || guides.length === 0) {
    return <p>No hay guías registradas.</p>;
  }

  return (
    <div className="card list-card">
      <table className="responsive-table">
        <thead>
          <tr>
            <th>Pedido</th>
            <th>Cliente</th>
            <th>Dirección</th>
            <th>Estado</th>
            <th>Fecha</th>
            <th>Comprobante</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {guides.map(g => (
            <tr key={g.id}>
              <td>{g.order_number}</td>
              <td>{g.customer_name}</td>
              <td className="address-cell">{g.address}</td>
              <td><span className={`status ${g.status.replace(" ", "-").toLowerCase()}`}>{g.status}</span></td>
              <td>{new Date(g.created_at).toLocaleString()}</td>
              <td>
                {g.file_name ? <small>{g.file_name}</small> : <small className="muted">—</small>}
              </td>
              <td>
                <button className="btn" onClick={() => onEdit(g.id)}>Editar</button>
                <button className="btn danger" onClick={() => onDelete(g.id)}>Borrar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
