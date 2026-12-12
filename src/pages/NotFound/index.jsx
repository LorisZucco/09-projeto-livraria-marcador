import { Link } from "react-router";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <section>
      <h1>Página não encontrada</h1>
      <Link to={"/livros"}>Voltar para página de livros</Link>
    </section>
  );
}
