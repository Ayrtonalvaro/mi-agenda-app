export function validateEventTitle(title: string): string | null {
  if (!title.trim()) return 'El nombre del evento es obligatorio';
  if (title.trim().length < 3) return 'El nombre debe tener al menos 3 caracteres';
  if (title.trim().length > 100) return 'El nombre no puede superar los 100 caracteres';
  return null;
}

export function validateEventDate(date: string): string | null {
  if (!date.trim()) return null;
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(date.trim())) return 'Formato de fecha inválido (YYYY-MM-DD)';

  const parts = date.trim().split('-').map(Number);
  const [year, month, day] = parts;

  if (month < 1 || month > 12) return 'La fecha no es válida';
  if (day < 1 || day > 31) return 'La fecha no es válida';

  const parsed = new Date(year, month - 1, day);
  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return 'La fecha no es válida';
  }

  return null;
}

export interface EventFormData {
  title: string;
  date: string;
  description?: string;
}

export interface EventFormErrors {
  title?: string;
  date?: string;
}

export function validateEventForm(data: EventFormData): EventFormErrors {
  const errors: EventFormErrors = {};
  const titleError = validateEventTitle(data.title);
  if (titleError) errors.title = titleError;
  const dateError = validateEventDate(data.date);
  if (dateError) errors.date = dateError;
  return errors;
}

export function formatEventDate(date: string): string {
  if (!date) return 'Sin fecha';
  const parts = date.split('-');
  if (parts.length !== 3) return date;
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const monthIndex = parseInt(parts[1], 10) - 1;
  if (monthIndex < 0 || monthIndex >= 12) return date;
  return `${parseInt(parts[2], 10)} ${months[monthIndex]} ${parts[0]}`;
}

export function isFormValid(errors: EventFormErrors): boolean {
  return Object.keys(errors).length === 0;
}
