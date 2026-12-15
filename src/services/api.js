const apiURL = "https://api-livraria.coolify.fps92.dev";

async function getBooks() {
  try {
    const response = await fetch(`${apiURL}/books`);

    if (!response.ok) {
      throw new Error(`A API respondeu ${response.status}`);
    }

    const data = await response.json();

    console.log(data);

    return data;
  } catch (error) {
    console.error(error);
    throw new Error("Não foi possível carregar os livros!");
  }
}

// getBooks();

async function getBookById(id) {
  try {
    const response = await fetch(`${apiURL}/books/${id}`);

    if (response.status == 404) {
      const data = await response.json();
      //console.log(data.message);

      throw new Error(data.message);
    }

    if (!response.ok) {
      throw new Error(`A API respondeu ${response.status}`);
    }

    const data = await response.json();

    console.log(data);

    return data;
  } catch (error) {
    console.error(error);
    throw new Error("Não foi possível carregar os livros!");
  }
}

getBookById(1999);
