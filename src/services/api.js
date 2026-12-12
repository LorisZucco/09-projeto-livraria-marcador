const apiUrl = "https://api-livraria.coolify.fps92.dev";

async function getBooks() {
  const response = await fetch(`${apiUrl}/books`);

  const data = await response.json();

  console.log(data);
}

getBooks();
