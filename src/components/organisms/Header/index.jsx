import styles from "./header.module.css";

import { Link, NavLink } from "react-router";

function linkClass({ isActive }) {
  const active = isActive ? styles.active : styles.link;

  return active;
}

export default function Header() {
  return (
    <header className={styles.header}>
      <Link className={styles.logo} to={"/livros"}>
        Livraria Marcador
      </Link>

      <nav className={styles.nav}>
        <NavLink to={"/livros"} className={linkClass}>
          Livros
        </NavLink>
        <NavLink to={"/sacola"} className={linkClass}>
          Sacola
        </NavLink>
      </nav>
    </header>
  );
}
