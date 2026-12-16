export default function formatCurrency(value) {
  const brlValue = `R$ ${value.toFixed(2).replace(".", ",")}`;

  return brlValue;
}
