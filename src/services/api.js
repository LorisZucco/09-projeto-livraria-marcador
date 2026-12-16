const apiURL = "https://api-livraria.coolify.fps92.dev";

export async function getBooks() {
  try {
    const response = await fetch(`${apiURL}/books`);

    if (!response.ok) {
      throw new Error(`A API respondeu ${response.status}`);
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.error(error);
    throw new Error("Não foi possível carregar os livros!");
  }
}

export async function getBookById(id) {
  try {
    const response = await fetch(`${apiURL}/books/${id}`);

    if (response.status == 404) {
      const data = await response.json();

      throw new Error(data.message);
    }

    if (!response.ok) {
      throw new Error(`A API respondeu ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw new Error("Não foi possível carregar os livros!");
  }
}
