import { useEffect, useState } from "react";

import BookList from "../../components/organisms/BookList";
import StatusMessage from "../../components/atoms/StatusMessage";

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

      {isLoading && <StatusMessage>Carregando livros...</StatusMessage>}

      {errorMessage != "" && (
        <StatusMessage isError>{errorMessage}</StatusMessage>
      )}

      {!isLoading && errorMessage == "" && books.length == 0 && (
        <StatusMessage>Lista de livros vazia</StatusMessage>
      )}

      {books.length > 0 && <BookList books={books} />}
    </section>
  );
}
