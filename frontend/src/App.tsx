// import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import PersonasList from "./components/PersonasList";
import PersonaForm from "./components/PersonaForm";
import PersonaDetail from "./components/PersonaDetail";

export default function App() {
  return (
    <div style={{ padding: 16 }}>
      <header>
        <h1>CRUD Personas</h1>
        <nav>
          <Link to="/">Personas</Link>{" | "}
          <Link to="/new">Nueva persona</Link>
        </nav>
      </header>

      <main style={{ marginTop: 16 }}>
        <Routes>
          <Route path="/" element={<PersonasList />} />
          <Route path="/new" element={<PersonaForm />} />
          <Route path="/edit/:id" element={<PersonaForm />} />
          <Route path="/view/:id" element={<PersonaDetail />} />
        </Routes>
      </main>
    </div>
  );
}