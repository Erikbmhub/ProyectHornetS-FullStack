import { NavLink } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.ts";

// Barra de navegación: arriba la marca y la sesión; las secciones van abajo en móvil
// y a la izquierda en escritorio (ver styles/components.css)
export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();

  const links = [
    { to: "/", label: "Mapa" },
    { to: "/scan", label: "Escanear" },
    { to: "/leads", label: "Leads" },
    { to: "/help", label: "Ayuda" },
  ];
  // La sección de usuarios solo la ven los administradores
  if (isAdmin) {
    links.push({ to: "/users", label: "Usuarios" });
  }

  return (
    <>
      <header className="topbar">
        <span className="topbar__brand">Hornet Leads</span>
        <div className="topbar__session">
          <span className="topbar__email">{user?.email}</span>
          <button type="button" className="btn btn--ghost" onClick={() => void logout()}>
            Salir
          </button>
        </div>
      </header>

      <nav className="sections" aria-label="Secciones">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) => (isActive ? "sections__link sections__link--active" : "sections__link")}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
