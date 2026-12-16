import { useEffect, useEffectEvent, useState } from "react";

import styles from "./books.module.css";

import { getBooks } from "../../services/api";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isloading, setIsLoading] = useState(true);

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
      {isloading ? (
        <p>Carregando livros...</p>
      ) : (
        books.length == 0 && <p>Lista de livros vazia</p>
      )}
      {errorMessage != "" && <p>{errorMessage}</p>}

      <ul>
        {books.map((book) => (
          <li key={book.id}>{book.title}</li>
        ))}
      </ul>
    </section>
  );
}
