import { Link } from "react-router";

import styles from "./book-card.module.css";

import formatCurrency from "../../../utils/currency";
import formatDate from "../../../utils/date";

export default function BookCard({ book }) {
  return (
    <article className={styles.card}>
      <img
        className={styles.cover}
        src={book.image}
        alt={`Capa do livro ${book.title}`}
      />

      <div className={styles.info}>
        <h2 className={styles.title}>{book.title}</h2>
        <p className={styles.author}>{book.author}</p>
        <p className={styles.details}>
          {book.category} · {formatDate(book.releaseDate)}
        </p>
        <p className={styles.price}>{formatCurrency(book.price)}</p>

        <Link className={styles.link} to={`/livros/${book.id}`}>
          Ver detalhes
        </Link>

        <button className={styles.button}>Adicionar à sacola</button>
      </div>
    </article>
  );
}
