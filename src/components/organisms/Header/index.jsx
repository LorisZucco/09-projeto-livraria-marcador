import styles from "./header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
        <h1 className={styles.logo}>Projeto Livraria Marcador</h1>

        <nav className={styles.nav}>
            <a href="/livros">Livros</a>
            <a href="/sacola">Sacola</a>
        </nav>
    </header>
    
  )
}
