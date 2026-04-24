// Formats a raw digit string into the 0XXX XXX XXX mask
export function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 10);
  if (!digits) return '';

  // Force first digit to be 0
  const normalized = digits.startsWith('0') ? digits : '0' + digits.slice(0, 9);
  const d = normalized.slice(0, 10);

  let out = d.slice(0, 1);
  if (d.length > 1) out += d.slice(1, 4);
  if (d.length > 4) out += ' ' + d.slice(4, 7);
  if (d.length > 7) out += ' ' + d.slice(7, 10);
  return out;
}

export function isValidPhone(value: string): boolean {
  return /^0\d{3} \d{3} \d{3}$/.test(value);
}
