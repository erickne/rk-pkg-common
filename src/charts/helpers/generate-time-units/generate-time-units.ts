import moment, { Moment } from 'moment';
import { ChartGroupBy } from '../../chart/chart';
import { LoggerService } from '../../../services/logger/logger.service';

const log = new LoggerService('rk-common:generate-time-units');

export interface TimeUnitsBetweenDates {
  date: Moment;
  label: string;
}

export const generateTimeUnitsBetweenDates = ({
  start,
  end,
  groupBy,
  format,
}: {
  start: Moment;
  end: Moment;
  groupBy: ChartGroupBy;
  format?: string;
}): TimeUnitsBetweenDates[] => {
  const result: TimeUnitsBetweenDates[] = [];

  if (start > end) {
    log.log(['Start date cannot be after end date: ', start, end]);
    throw new Error('Start date cannot be after end date');
  }

  if (groupBy === ChartGroupBy.Year) {
    start.startOf('year');
    const diff = end.diff(start, 'year');

    for (let i = 0; i <= diff; i++) {
      result.push({
        date: moment.utc(start).startOf('year'),
        label: start.format(format || 'YYYY'),
      });
      start = start.add(1, 'year');
    }
  } else if (groupBy === ChartGroupBy.Month) {
    start.startOf('month');
    const diff = end.diff(start, 'month');

    for (let i = 0; i <= diff; i++) {
      result.push({
        date: moment.utc(start).startOf('month').startOf('day'),
        label: start.format(format || 'YYYY-MM'),
      });
      start = start.add(1, 'month');
    }
  } else if (groupBy === ChartGroupBy.Day) {
    start.startOf('day');
    const diff = end.diff(start, 'day');

    for (let i = 0; i <= diff; i++) {
      result.push({
        date: moment.utc(start).startOf('day'),
        label: start.format(format || 'YYYY-MM-DD'),
      });
      start = start.add(1, 'day');
    }
  }

  log.log('Generated time units between dates: ');
  log.log(result);

  return result;
};
