import { describe, it, expect } from 'vitest';
import { formatPhone, isValidPhone } from '@/utils/phone';

describe('formatPhone', () => {
  it('returns empty string for empty input', () => {
    expect(formatPhone('')).toBe('');
  });

  it('formats a full 10-digit number correctly', () => {
    expect(formatPhone('0671234567')).toBe('0671 234 567');
  });

  it('handles partial input — 4 digits', () => {
    expect(formatPhone('0671')).toBe('0671');
  });

  it('handles partial input — 7 digits', () => {
    expect(formatPhone('0671234')).toBe('0671 234');
  });

  it('strips non-digit characters', () => {
    expect(formatPhone('067-123-45-67')).toBe('0671 234 567');
  });

  it('prepends 0 when first digit is not 0', () => {
    expect(formatPhone('671234567')).toBe('0671 234 567');
  });

  it('truncates input longer than 10 digits', () => {
    expect(formatPhone('067123456789')).toBe('0671 234 567');
  });
});

describe('isValidPhone', () => {
  it('returns true for a valid phone', () => {
    expect(isValidPhone('0671 234 567')).toBe(true);
  });

  it('returns false for incomplete phone', () => {
    expect(isValidPhone('0671 234')).toBe(false);
  });

  it('returns false for unmasked phone', () => {
    expect(isValidPhone('0671234567')).toBe(false);
  });

  it('returns false for empty string', () => {
    expect(isValidPhone('')).toBe(false);
  });
});
