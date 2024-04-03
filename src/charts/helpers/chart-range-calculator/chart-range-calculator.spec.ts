import { chartRangeCalculator, ChartRanges } from './chart-range-calculator';
import moment from 'moment';
import { ChartGroupBy } from '../../chart/chart';

describe('chartRangeCalculator', () => {
  test('should return the expected object when given ChartRanges.Range7', () => {
    const result = chartRangeCalculator(ChartRanges.Range7);

    expect(result).toEqual({
      key: ChartRanges.Range7,
      defaultGroupBy: ChartGroupBy.Day,
      actualDateStart: moment().subtract(7, 'days').startOf('day'),
      actualDateEnd: moment().endOf('days'),
      compareDateStart: moment().subtract(15, 'days').startOf('day'),
      compareDateEnd: moment().subtract(8, 'days').endOf('days'),
    });
  });

  test('should return the expected object when given ChartRanges.RangeCustom', () => {
    const actualDateStart = moment().subtract(2, 'days').startOf('day');
    const actualDateEnd = moment().subtract(1, 'days').startOf('day');
    const compareDateStart = moment().subtract(4, 'days').startOf('day');
    const compareDateEnd = moment().subtract(3, 'days').endOf('days');

    const result = chartRangeCalculator(ChartRanges.RangeCustom, {
      actualDateStart,
      actualDateEnd,
      compareDateStart,
      compareDateEnd,
    });

    expect(result).toEqual({
      key: ChartRanges.RangeCustom,
      defaultGroupBy: ChartGroupBy.Month,
      actualDateStart,
      actualDateEnd,
      compareDateStart,
      compareDateEnd,
    });
  });

  test('should return the expected object when given ChartRanges.RangeFull', () => {
    const result = chartRangeCalculator(ChartRanges.RangeFULL);

    expect(result.key).toEqual(ChartRanges.RangeFULL);
    expect(result.actualDateEnd.diff(result.actualDateStart, 'years')).toBeGreaterThanOrEqual(198);
  });

  test('should throw call ChartRanges.RangeCustom with correct params', () => {
    expect(() => chartRangeCalculator(ChartRanges.RangeCustom)).toThrow(
      'Custom range must receive a customRange object',
    );
  });
});
