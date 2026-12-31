// Smart phone formatter for Gold Tour lead forms:
// - Pre-filled with "+7 " by default
// - Allows completely deleting "+7" to enter 10-digit numbers without country code,
//   11-digit numbers starting with 8, or any international number.

export const DEFAULT_PHONE_VALUE = '+7 ';

function formatTenDigits(d) {
  if (d.length === 0) return '';
  if (d.length <= 3) return d;
  if (d.length <= 6) return `${d.slice(0, 3)} ${d.slice(3)}`;
  if (d.length <= 8) return `${d.slice(0, 3)} ${d.slice(3, 6)}-${d.slice(6)}`;
  return `${d.slice(0, 3)} ${d.slice(3, 6)}-${d.slice(6, 8)}-${d.slice(8, 10)}`;
}

function formatParenthesizedTen(prefix, d) {
  if (d.length === 0) return `${prefix} `;
  if (d.length <= 3) return `${prefix} (${d}`;
  if (d.length <= 6) return `${prefix} (${d.slice(0, 3)}) ${d.slice(3)}`;
  if (d.length <= 8) return `${prefix} (${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
  return `${prefix} (${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6, 8)}-${d.slice(8, 10)}`;
}

export function formatPhoneInput(nextRaw, prevValue = '') {
  if (typeof nextRaw !== 'string') return '';

  const isDeleting = nextRaw.length < prevValue.length;

  // Let the user backspace smoothly through "+7 " -> "+7" -> "+" -> ""
  if (isDeleting) {
    if (nextRaw === '' || nextRaw === '+' || nextRaw === '+7' || nextRaw === '+7 ') {
      return nextRaw;
    }
    // If user backspaced over trailing formatting punctuation like ") " or "-", strip trailing non-digits
    const prevDigits = prevValue.replace(/\D/g, '');
    const nextDigits = nextRaw.replace(/\D/g, '');
    if (prevDigits === nextDigits) {
      return nextRaw.replace(/[\s()-]+$/, '');
    }
  }

  const trimmed = nextRaw.trimStart();
  if (trimmed === '') return '';
  if (trimmed === '+') return '+';

  // Case 1: Starts with "+"
  if (trimmed.startsWith('+')) {
    let digits = trimmed.replace(/\D/g, '');
    if (digits.length === 0) return '+';

    // Russian +7 formatting
    if (digits.startsWith('7')) {
      // Handle pasting a full +79... or 89... number right after pre-filled "+7 "
      if (digits.length === 12 && (digits.startsWith('779') || digits.startsWith('789'))) {
        digits = '7' + digits.slice(2);
      }
      const rest = digits.slice(1, 11);
      if (rest.length === 0) return nextRaw.endsWith(' ') ? '+7 ' : '+7';
      return formatParenthesizedTen('+7', rest);
    }

    // Any other international country code (+375, +90, +971, etc.)
    return '+' + digits.slice(0, 15);
  }

  // Case 2: User removed "+7" and typed digits directly
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length === 0) return '';

  // Domestic 8 (9XX) XXX-XX-XX
  if (digits.startsWith('8') && digits.length <= 11) {
    const rest = digits.slice(1, 11);
    if (rest.length === 0) return '8';
    return formatParenthesizedTen('8', rest);
  }

  // 10-digit number without country code (e.g. 960 189-24-64)
  if (digits.length <= 10) {
    return formatTenDigits(digits);
  }

  return digits.slice(0, 15);
}

export function isValidPhone(value) {
  const digits = String(value || '').replace(/\D/g, '');
  if (String(value || '').trim().startsWith('+7') || digits.startsWith('8')) {
    return digits.length === 11;
  }
  return digits.length >= 10 && digits.length <= 15;
}

export function normalizePhoneForLead(value) {
  const raw = String(value || '').trim();
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10 && digits.startsWith('9')) {
    return formatParenthesizedTen('+7', digits);
  }
  return raw;
}
