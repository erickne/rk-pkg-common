import moment, {Moment} from 'moment';
import {ChartGroupBy} from '../../chart/chart';
import {ChartException} from '../../chart/chart-exception';

export enum ChartRanges {
  Range7 = 'Range7',
  Range15 = 'Range15',
  Range30 = 'Range30',
  Range60 = 'Range60',
  Range180 = 'Range180',
  RangeP1M = 'RangeP1M', // Past 1 Month
  RangeP3M = 'RangeP3M', // Past 3 Months
  RangeP6M = 'RangeP6M', // Past 6 Months
  RangeP12M = 'RangeP12M', // Past 12 Months
  Range365 = 'Range365',
  RangeTODAY = 'RangeTODAY',
  RangeMTD = 'RangeMTD', // First day of month to actual date
  RangeYTD = 'RangeYTD', // First day of year to actual date
  RangeCustom = 'RangeCustom',
  RangeFULL = 'RangeFULL',
}

interface ChartCustomRangeInterface {
  actualDateStart: Date | Moment;
  actualDateEnd: Date | Moment;
  compareDateStart?: Date | Moment | null;
  compareDateEnd?: Date | Moment | null;
}

export interface ChartRangeInterface {
  key: ChartRanges;
  actualDateStart: Moment;
  actualDateEnd: Moment;
  compareDateStart?: Moment | null;
  compareDateEnd?: Moment | null;
  defaultGroupBy: ChartGroupBy;
}

export const chartRangeCalculator = (
  range: ChartRanges,
  customRange?: ChartCustomRangeInterface,
): ChartRangeInterface => {
  switch (range) {
    case ChartRanges.Range7:
      return {
        key: range,
        actualDateStart: moment().subtract(7, 'days').startOf('day'),
        actualDateEnd: moment().endOf('days'),
        compareDateStart: moment().subtract(15, 'days').startOf('day'),
        compareDateEnd: moment().subtract(8, 'days').endOf('days'),
        defaultGroupBy: ChartGroupBy.Day,
      };
    case ChartRanges.Range15:
      return {
        key: range,
        actualDateStart: moment().subtract(15, 'days').startOf('day'),
        actualDateEnd: moment().endOf('days'),
        compareDateStart: moment().subtract(31, 'days').startOf('day'),
        compareDateEnd: moment().subtract(16, 'days').endOf('days'),
        defaultGroupBy: ChartGroupBy.Day,
      };
    case ChartRanges.Range30:
      return {
        key: range,
        actualDateStart: moment().subtract(30, 'days').startOf('day'),
        actualDateEnd: moment().endOf('days'),
        compareDateStart: moment().subtract(61, 'days').startOf('day'),
        compareDateEnd: moment().subtract(31, 'days').endOf('days'),
        defaultGroupBy: ChartGroupBy.Day,
      };
    case ChartRanges.Range60:
      return {
        key: range,
        actualDateStart: moment().subtract(60, 'days').startOf('day'),
        actualDateEnd: moment().endOf('days'),
        compareDateStart: moment().subtract(121, 'days').startOf('day'),
        compareDateEnd: moment().subtract(61, 'days').endOf('days'),
        defaultGroupBy: ChartGroupBy.Day,
      };
    case ChartRanges.Range180:
      return {
        key: range,
        actualDateStart: moment().subtract(180, 'days').startOf('day'),
        actualDateEnd: moment().endOf('days'),
        compareDateStart: moment()
          .subtract(180 * 2 + 1, 'days')
          .startOf('day'),
        compareDateEnd: moment()
          .subtract(180 + 1, 'days')
          .endOf('days'),
        defaultGroupBy: ChartGroupBy.Day,
      };
    case ChartRanges.Range365:
      return {
        key: range,
        actualDateStart: moment().subtract(365, 'days').startOf('day'),
        actualDateEnd: moment().endOf('days'),
        compareDateStart: moment()
          .subtract(365 * 2 + 1, 'days')
          .startOf('day'),
        compareDateEnd: moment()
          .subtract(365 + 1, 'days')
          .endOf('days'),
        defaultGroupBy: ChartGroupBy.Day,
      };
    case ChartRanges.RangeP1M:
      return {
        key: range,
        actualDateStart: moment().startOf('month').startOf('day'),
        actualDateEnd: moment().endOf('month').endOf('day'),
        compareDateStart: moment().subtract(1, 'month').startOf('month').startOf('day'),
        compareDateEnd: moment().subtract(1, 'month').endOf('month').endOf('day'),
        defaultGroupBy: ChartGroupBy.Day,
      };
    case ChartRanges.RangeP3M:
      return {
        key: range,
        actualDateStart: moment().subtract(2, 'months').startOf('month').startOf('day'),
        actualDateEnd: moment().endOf('month').endOf('day'),
        compareDateStart: moment().subtract(5, 'month').startOf('month').startOf('day'),
        compareDateEnd: moment().subtract(3, 'month').endOf('month').endOf('day'),
        defaultGroupBy: ChartGroupBy.Day,
      };
    case ChartRanges.RangeP6M:
      return {
        key: range,
        actualDateStart: moment().subtract(5, 'months').startOf('month').startOf('day'),
        actualDateEnd: moment().endOf('month').endOf('day'),
        compareDateStart: moment().subtract(11, 'month').startOf('month').startOf('day'),
        compareDateEnd: moment().subtract(6, 'month').endOf('month').endOf('day'),
        defaultGroupBy: ChartGroupBy.Month,
      };
    case ChartRanges.RangeP12M:
      return {
        key: range,
        actualDateStart: moment().subtract(11, 'months').startOf('month').startOf('day'),
        actualDateEnd: moment().endOf('month').endOf('day'),
        compareDateStart: moment().subtract(23, 'month').startOf('month').startOf('day'),
        compareDateEnd: moment().subtract(12, 'month').endOf('month').endOf('day'),
        defaultGroupBy: ChartGroupBy.Month,
      };
    case ChartRanges.RangeTODAY:
      return {
        key: range,
        actualDateStart: moment().startOf('day'),
        actualDateEnd: moment().endOf('day'),
        compareDateStart: moment().subtract(1, 'day').startOf('day'),
        compareDateEnd: moment().subtract(1, 'day').endOf('day'),
        defaultGroupBy: ChartGroupBy.Day,
      };
    case ChartRanges.RangeMTD:
      return {
        key: range,
        actualDateStart: moment().startOf('month').startOf('day'),
        actualDateEnd: moment().endOf('day'),
        compareDateStart: moment().subtract(1, 'month').startOf('day'),
        compareDateEnd: moment().subtract(1, 'month').endOf('day'),
        defaultGroupBy: ChartGroupBy.Day,
      };
    case ChartRanges.RangeYTD:
      return {
        key: range,
        actualDateStart: moment().startOf('year').startOf('day'),
        actualDateEnd: moment().endOf('day'),
        compareDateStart: moment().subtract(1, 'year').startOf('year').startOf('day'),
        compareDateEnd: moment().subtract(1, 'year').endOf('day'),
        defaultGroupBy: ChartGroupBy.Month,
      };
    case ChartRanges.RangeFULL:
      return {
        key: range,
        actualDateEnd: moment().add(100, 'years'),
        actualDateStart: moment().subtract(100, 'years'),
        compareDateStart: null,
        compareDateEnd: null,
        defaultGroupBy: ChartGroupBy.Year,
      };
    case ChartRanges.RangeCustom:
      if (!customRange) {
        throw new ChartException('Custom range must receive a customRange object');
      }
      return {
        key: range,
        actualDateStart: moment(customRange.actualDateStart),
        actualDateEnd: moment(customRange.actualDateEnd),
        compareDateStart: moment(customRange.compareDateStart),
        compareDateEnd: moment(customRange.compareDateEnd),
        defaultGroupBy: ChartGroupBy.Month,
      };
    default:
      throw new ChartException('Invalid range calculation');
  }
};
