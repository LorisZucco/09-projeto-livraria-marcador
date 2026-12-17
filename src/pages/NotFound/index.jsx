import { Link } from "react-router";

export default function NotFound() {
  return (
    <section>
      <h1>Página não encontrada</h1>
      <Link to={"/livros"}>Voltar para página de livros</Link>
    </section>
  );
}
