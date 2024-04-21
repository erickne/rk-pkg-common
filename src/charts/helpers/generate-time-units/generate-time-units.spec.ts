import moment from 'moment';
import { generateTimeUnitsBetweenDates } from './generate-time-units';
import { ChartGroupBy } from '../../chart/chart';

describe('generateTimeUnitsBetweenDates', () => {
  test('should generate an array with the correct length when the time unit is "days"', () => {
    const start = moment('2022-01-01');
    const end = moment('2022-01-05');
    const unit = ChartGroupBy.Day;

    const result = generateTimeUnitsBetweenDates({ start, end, groupBy: unit });

    expect(result.length).toBe(5);

    expect(result[0].date.format('YYYY-MM-DD')).toBe('2022-01-01');
    expect(result[4].date.format('YYYY-MM-DD')).toBe('2022-01-05');
  });

  test('should generate an array with the correct date and label values when the time unit is "months"', () => {
    const start = moment('2022-01-10');
    const end = moment('2022-03-20');
    const unit = ChartGroupBy.Month;

    const result = generateTimeUnitsBetweenDates({ start, end, groupBy: unit });

    expect(result.length).toBe(3);
    expect(result[0].date.format('YYYY-MM-DD')).toBe('2022-01-01'); // return to first day of month
    expect(result[1].date.format('YYYY-MM-DD')).toBe('2022-02-01'); // return to first day of month
    expect(result[2].date.format('YYYY-MM-DD')).toBe('2022-03-01'); // return to first day of month
  });

  test('should generate an array with the correct date and label values when the time unit is "years"', () => {
    const start = moment('2022-01-01');
    const end = moment('2026-03-01');
    const unit = ChartGroupBy.Year;

    const result = generateTimeUnitsBetweenDates({ start, end, groupBy: unit });

    expect(result.length).toBe(5);

    expect(result[0].date.format('YYYY')).toBe('2022');
    expect(result[0].label).toBe('2022');
    expect(result[4].date.format('YYYY')).toBe('2026');
    expect(result[4].label).toBe('2026');
    expect(result[4].date.format('YYYY-MM-DD')).toBe('2026-01-01'); // return to first day of year
  });

  test('should generate an array with the correct format for the label value when a format is provided', () => {
    const start = moment('2022-01-01');
    const end = moment('2022-01-05');
    const unit = ChartGroupBy.Day;
    const format = 'YYYY/MM/DD';

    const result = generateTimeUnitsBetweenDates({ start, end, groupBy: unit, format });

    expect(result[0].label).toBe('2022/01/01');
    expect(result[1].label).toBe('2022/01/02');
    expect(result[2].label).toBe('2022/01/03');
    expect(result[3].label).toBe('2022/01/04');
    expect(result[4].label).toBe('2022/01/05');
  });

  test('should throw an error when the start date is after the end date', () => {
    const start = moment('2022-01-05');
    const end = moment('2022-01-01');
    const unit = ChartGroupBy.Day;

    expect(() => {
      generateTimeUnitsBetweenDates({ start, end, groupBy: unit });
    }).toThrow('Start date cannot be after end date');
  });

  test('should generate an array with the correct length when the date range is one day', () => {
    const start = moment('2022-01-01');
    const end = moment('2022-01-01');
    const unit = ChartGroupBy.Day;

    const result = generateTimeUnitsBetweenDates({ start, end, groupBy: unit });

    expect(result.length).toBe(1);
  });

  test('should generate an array with the correct length when the date range is one year starting on a leap year', () => {
    const start = moment('2020-02-29');
    const end = moment('2021-02-28');
    const unit = ChartGroupBy.Day;

    const result = generateTimeUnitsBetweenDates({ start, end, groupBy: unit });

    expect(result.length).toBe(366);
  });

  test('should generate an array with the correct format for the label value when a format is provided', () => {
    const start = moment('2023-03-08');
    const end = moment('2024-03-08');
    const unit = ChartGroupBy.Month;
    const format = 'YYYY/MM/DD';

    const result = generateTimeUnitsBetweenDates({ start, end, groupBy: unit, format });

    expect(result[0].label).toBe('2023/03/01');
    expect(result[1].label).toBe('2023/04/01');
    expect(result[2].label).toBe('2023/05/01');
    expect(result[3].label).toBe('2023/06/01');
    expect(result[4].label).toBe('2023/07/01');
    expect(result[5].label).toBe('2023/08/01');
    expect(result[6].label).toBe('2023/09/01');
    expect(result[7].label).toBe('2023/10/01');
    expect(result[8].label).toBe('2023/11/01');
    expect(result[9].label).toBe('2023/12/01');
    expect(result[10].label).toBe('2024/01/01');
    expect(result[11].label).toBe('2024/02/01');
    expect(result[12].label).toBe('2024/03/01');
  });

  test('should generate an array with the correct format group by month', () => {
    const start = moment('2023-09-09');
    const end = moment('2024-03-08');
    const unit = ChartGroupBy.Month;
    const format = 'YYYY/MM';

    const result = generateTimeUnitsBetweenDates({ start, end, groupBy: unit, format });

    expect(result[0].label).toBe('2023/09');
    expect(result[1].label).toBe('2023/10');
    expect(result[2].label).toBe('2023/11');
    expect(result[3].label).toBe('2023/12');
    expect(result[4].label).toBe('2024/01');
    expect(result[5].label).toBe('2024/02');
    expect(result[6].label).toBe('2024/03');
  });

  test('should generate an array with the correct format group by day', () => {
    const start = moment('2023-09-09');
    const end = moment('2024-03-08');
    const unit = ChartGroupBy.Day;
    const format = 'YYYY/MM/DD';

    const result = generateTimeUnitsBetweenDates({ start, end, groupBy: unit, format });

    expect(result[0].label).toBe('2023/09/09');
    expect(result[result.length - 1].label).toBe('2024/03/08');
  });

  test('should generate an array with the correct format group by year', () => {
    const start = moment('2019-09-09');
    const end = moment('2024-03-08');
    const unit = ChartGroupBy.Year;
    const format = 'YYYY';

    const result = generateTimeUnitsBetweenDates({ start, end, groupBy: unit, format });

    expect(result[0].label).toBe('2019');
    expect(result[result.length - 1].label).toBe('2024');
  });
});
