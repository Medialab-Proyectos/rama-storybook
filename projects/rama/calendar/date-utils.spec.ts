import { addMonths, formatDDMMYYYY, monthGrid, sameDay, weekdayIndex } from './date-utils';

describe('date-utils', () => {
  it('formatea DD/MM/AAAA', () => {
    expect(formatDDMMYYYY(new Date(2026, 11, 7))).toBe('07/12/2026');
    expect(formatDDMMYYYY(null)).toBe('');
  });
  it('la semana empieza el lunes', () => {
    expect(weekdayIndex(new Date(2026, 11, 7))).toBe(0); // lunes
    expect(weekdayIndex(new Date(2026, 11, 13))).toBe(6); // domingo
  });
  it('sumar meses no se pasa al mes siguiente en días 31', () => {
    expect(addMonths(new Date(2026, 0, 31), 1).getMonth()).toBe(1);
  });
  it('la grilla del mes empieza en lunes y trae semanas completas', () => {
    const g = monthGrid(new Date(2026, 11, 1));
    expect(g.length % 7).toBe(0);
    expect(weekdayIndex(g[0])).toBe(0);
    expect(g.some(d => sameDay(d, new Date(2026, 11, 31)))).toBe(true);
  });
});
