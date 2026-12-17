import styles from "./book-list.module.css";
import BookCard from "../../organisms/BookCard";

export default function BookList({ books }) {
  return (
    <ul className={styles.list}>
      {books.map(() => (
        <li className={styles.item}>
          <BookCard book={book} />
        </li>
      ))}
    </ul>
  );
}
