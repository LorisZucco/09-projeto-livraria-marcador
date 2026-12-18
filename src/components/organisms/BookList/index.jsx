import styles from "./book-list.module.css";

import BookCard from "../../molecule/BookCard";

export default function BookList({ books }) {
  return (
    <ul className={styles.list}>
      {books.map((book) => (
        <li key={book.id} className={styles.item}>
          <BookCard book={book} />
        </li>
      ))}
    </ul>
  );
}
