import React from "react";
import GuidesManager from "./components/GuidesManager";

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Gestión de Guías de Entrega</h1>
        <p className="subtitle">Registrar, ver y actualizar guías con comprobantes</p>
      </header>

      <main className="main">
        <GuidesManager />
      </main>

      <footer className="footer">
        <small>Mini sistema — SQLite en el navegador · Persistencia en localStorage</small>
      </footer>
    </div>
  );
}
