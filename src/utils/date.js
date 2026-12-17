export default function formatDate(isoDate) {
  const date = new Date(isoDate).toLocaleDateString("pt-BR", {
    timeZone: "America/Sao_Paulo",
  });

  return date;
}
