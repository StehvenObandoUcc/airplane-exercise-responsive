/**
 * Genera un código de ticket único y realista para la confirmación de reserva
 * Ejemplos: SKY-A7F3K9, BOG-8M2QX, AV-9D4P7L
 * @param {string} prefix - Prefijo opcional (SKY, BOG, AV)
 * @returns {string} Código de reserva
 */
export function generateTicketCode(prefix = "SKY") {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let randomPart = "";
  for (let i = 0; i < 6; i++) {
    randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `${prefix}-${randomPart}`;
}
