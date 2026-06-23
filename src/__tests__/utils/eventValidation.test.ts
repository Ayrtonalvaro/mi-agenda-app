import {
  validateEventTitle,
  validateEventDate,
  validateEventForm,
  formatEventDate,
  isFormValid,
} from '../../utils/eventValidation';

describe('validateEventTitle', () => {
  it('retorna error si el título está vacío', () => {
    expect(validateEventTitle('')).toBe('El nombre del evento es obligatorio');
    expect(validateEventTitle('   ')).toBe('El nombre del evento es obligatorio');
  });

  it('retorna error si el título tiene menos de 3 caracteres', () => {
    expect(validateEventTitle('ab')).toBe('El nombre debe tener al menos 3 caracteres');
  });

  it('retorna error si el título supera los 100 caracteres', () => {
    expect(validateEventTitle('a'.repeat(101))).toBe('El nombre no puede superar los 100 caracteres');
  });

  it('retorna null para un título válido', () => {
    expect(validateEventTitle('Reunión de equipo')).toBeNull();
    expect(validateEventTitle('Cumpleaños')).toBeNull();
  });
});

describe('validateEventDate', () => {
  it('retorna null si la fecha está vacía (es opcional)', () => {
    expect(validateEventDate('')).toBeNull();
  });

  it('retorna error si el formato es inválido', () => {
    expect(validateEventDate('15-07-2026')).toBe('Formato de fecha inválido (YYYY-MM-DD)');
    expect(validateEventDate('2026/07/15')).toBe('Formato de fecha inválido (YYYY-MM-DD)');
  });

  it('retorna error si la fecha no es una fecha válida', () => {
    expect(validateEventDate('2026-13-01')).toBe('La fecha no es válida');
    expect(validateEventDate('2026-02-30')).toBe('La fecha no es válida');
  });

  it('retorna null para una fecha válida', () => {
    expect(validateEventDate('2026-07-15')).toBeNull();
    expect(validateEventDate('2025-01-01')).toBeNull();
  });
});

describe('validateEventForm', () => {
  it('retorna errores cuando el título está vacío', () => {
    const errors = validateEventForm({ title: '', date: '' });
    expect(errors.title).toBe('El nombre del evento es obligatorio');
  });

  it('retorna error de fecha cuando el formato es inválido', () => {
    const errors = validateEventForm({ title: 'Reunión', date: 'invalida' });
    expect(errors.date).toBe('Formato de fecha inválido (YYYY-MM-DD)');
  });

  it('retorna objeto vacío cuando todo es válido', () => {
    const errors = validateEventForm({ title: 'Reunión de equipo', date: '2026-07-15' });
    expect(errors).toEqual({});
  });
});

describe('formatEventDate', () => {
  it('formatea una fecha correctamente', () => {
    expect(formatEventDate('2026-07-15')).toBe('15 Jul 2026');
  });

  it('retorna "Sin fecha" cuando está vacío', () => {
    expect(formatEventDate('')).toBe('Sin fecha');
  });

  it('retorna el valor original si el formato no es reconocido', () => {
    expect(formatEventDate('15/07/2026')).toBe('15/07/2026');
    expect(formatEventDate('invalido')).toBe('invalido');
  });
});

describe('isFormValid', () => {
  it('retorna true si no hay errores', () => {
    expect(isFormValid({})).toBe(true);
  });

  it('retorna false si hay errores', () => {
    expect(isFormValid({ title: 'Error' })).toBe(false);
  });
});
