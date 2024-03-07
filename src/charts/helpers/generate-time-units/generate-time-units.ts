import {Moment} from "moment/moment";
import moment from "moment";
import {ChartGroupBy} from "../../chart";

export interface TimeUnitsBetweenDates {
  date: Moment,
  label: string
}

export const generateTimeUnitsBetweenDates = ({
                                                start: startInput, end: endInput, groupBy, format
                                              }: {
  start: Moment,
  end: Moment,
  groupBy: ChartGroupBy,
  format?: string
}): TimeUnitsBetweenDates[] => {
  const result: TimeUnitsBetweenDates[] = [];

  // Duplicate variable because it was modifying the original
  let start = moment.utc(startInput)
  let end = moment.utc(endInput)

  if (start > end) {
    throw new Error('Start date cannot be after end date')
  }

  if (groupBy === ChartGroupBy.Year) {
    while (start <= end) {
      const newDate = moment(start).startOf('year').startOf('month').startOf('day')
      result.push({
        date: newDate,
        label: newDate.format(format || 'YYYY')
      });
      start = start.add(1, 'year');
    }
    // It's necessary to add the last year
    const newDate = moment(start).startOf('year').startOf('month').startOf('day')
    result.push({
      date: newDate,
      label: newDate.format(format || 'YYYY')
    });
  } else if (groupBy === ChartGroupBy.Month) {
    while (start <= end) {
      const newDate = moment(start).startOf('month').startOf('day')
      result.push({
        date: newDate,
        label: newDate.format(format || 'YYYY-MM-DD')
      });
      start = start.add(1, 'month');
    }
    // It's necessary to add the last month
    const newDate = moment(start).startOf('month').startOf('day')
    result.push({
      date: newDate,
      label: newDate.format(format || 'YYYY-MM-DD')
    });
  } else if (groupBy === ChartGroupBy.Day) {
    while (start <= end) {
      const newDate = moment(start).startOf('day')
      result.push({
        date: newDate,
        label: newDate.format(format || 'YYYY-MM-DD')
      });
      start = start.add(1, 'day');
    }
  }

  return result;
}
