/**
 * Formatea un valor numérico a formato de moneda USD limpio ($1,920 o USD 1,920)
 * @param {number} amount - Monto numérico
 * @param {boolean} withCode - Si incluye 'USD' o el símbolo '$'
 * @returns {string} Texto formateado
 */
export function formatCurrency(amount, withCode = false) {
  if (typeof amount !== "number" || isNaN(amount)) {
    return "$0";
  }

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  });

  const formatted = formatter.format(amount);

  if (withCode) {
    return `USD ${formatted.replace("$", "")}`;
  }

  return formatted;
}
