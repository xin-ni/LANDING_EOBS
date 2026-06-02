import { Link, NavLink } from "react-router-dom";

const menuItems = [
  { label: "Inicio", path: "/" },
  { label: "Gestión de Proyectos", path: "/gestion-proyectos" },
  { label: "MBA", path: "/mba" },
  { label: "Innovación Digital", path: "/innovacion-digital" },
  { label: "Capital Humano", path: "/capital-humano" },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          European Open
        </Link>

        <nav className="main-nav">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <a href="#formulario" className="header-cta">
          Postular
        </a>
      </div>
    </header>
  );
}