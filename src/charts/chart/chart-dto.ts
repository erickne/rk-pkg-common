import {
  ChartClasses,
  ChartConstructPropsInterface,
  ChartExportInterface,
  ChartExportInterfaces,
  ChartGroupBy,
  ChartRangeExportInterface,
  ChartTypes,
} from './chart';
import { ChartRangeInterface, ChartRanges } from '../helpers';
import { progressChartDTO, ProgressChartExportInterface } from '../progress-chart';
import { ChartException } from './chart-exception';
import moment from 'moment';
import { pieChartDTO, PieChartExportInterface } from '../pie-chart';
import { metricChartDTO, MetricChartExportInterface } from '../metric-chart';
import { evolutionChartDTO, EvolutionChartExportInterface } from '../evolution-chart';

export const chartRangeDTO = (data: ChartRangeExportInterface): ChartRangeInterface => {
  if (!moment(data.actualDateStart).isValid()) {
    throw new ChartException('Invalid actual date start');
  }
  if (!moment(data.actualDateEnd).isValid()) {
    throw new ChartException('Invalid actual date end');
  }
  if (data.compareDateStart && !moment(data.compareDateStart).isValid()) {
    throw new ChartException('Invalid compare date start');
  }
  if (data.compareDateEnd && !moment(data.compareDateEnd).isValid()) {
    throw new ChartException('Invalid compare date end');
  }

  if (!ChartRanges[data.key]) {
    throw new ChartException('Invalid chart range');
  }
  if (!data.actualDateStart) {
    throw new ChartException('Invalid actual date start');
  }
  if (!data.actualDateEnd) {
    throw new ChartException('Invalid actual date end');
  }

  return {
    key: ChartRanges[data.key],
    actualDateStart: moment(data.actualDateStart),
    actualDateEnd: moment(data.actualDateEnd),
    compareDateStart: data?.compareDateStart ? moment(data.compareDateStart) : null,
    compareDateEnd: data?.compareDateEnd ? moment(data.compareDateEnd) : null,
    defaultGroupBy: ChartGroupBy.Month,
  };
};

export const chartConstructPropsDTO = (
  data: ChartExportInterface,
): ChartConstructPropsInterface => {
  return {
    title: data.title,
    subtitle: data.subtitle,
    tooltip: data.tooltip,
    numberFormat: data.numberFormat,
    showLegend: data.showLegend,
    extra: data?.extra,
    messages: data?.messages,
    range: chartRangeDTO(data.range),
  };
};

export const chartDTO = (data: ChartExportInterfaces): ChartClasses => {
  switch (data.type) {
    case ChartTypes.Progress:
      return progressChartDTO(data as ProgressChartExportInterface);
    case ChartTypes.Pie:
      return pieChartDTO(data as PieChartExportInterface);
    case ChartTypes.Metric:
      return metricChartDTO(data as MetricChartExportInterface);
    case ChartTypes.Evolution:
      return evolutionChartDTO(data as EvolutionChartExportInterface);
    default:
      throw new ChartException('Invalid chart type');
  }
};
