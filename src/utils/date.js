export default function formatDate(isoDate) {
  if (!isoDate) {
    const errorMessage = "Data a confirmar";
    return errorMessage;
  }
  const date = new Date(isoDate).toLocaleDateString("pt-BR", {
    timeZone: "America/Sao_Paulo",
  });

  return date;
}
