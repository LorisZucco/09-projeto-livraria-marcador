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
        <h2>{book.title}</h2>
        <p className={styles.author}>{book.author}</p>
        <p>{book.category}</p>
        <p>{formatDate(book.releaseDate)}</p>
      </div>
    </article>
  );
}
