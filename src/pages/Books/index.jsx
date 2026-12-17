import { useEffect, useState } from "react";

import styles from "./books.module.css";

import BookCard from "../../components/molecule/BookCard";

import { getBooks } from "../../services/api";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadBooks() {
      try {
        const data = await getBooks();
        setBooks(data);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadBooks();
  }, []);

  return (
    <section>
      <h1>Livros</h1>

      {isLoading ? (
        <p>Carregando livros...</p>
      ) : (
        books.length == 0 && <p>Lista de livros vazia</p>
      )}

      {errorMessage != "" && <p>{errorMessage}</p>}

      <ul>
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </ul>
    </section>
  );
}
