import {
  ChartClasses,
  ChartConstructPropsInterface,
  ChartExportInterface,
  ChartRangeExportInterface,
  ChartTypes
} from "./chart";
import {ChartRangeInterface, ChartRanges} from "../helpers/chart-range-calculator/chart-range-calculator";
import {progressChartDTO} from "../progress-chart/progress-chart-dto";
import {ProgressChartExportInterface} from "../progress-chart/progress-chart";
import {ChartException} from "./chart-exception";
import moment from "moment";
import {PieChartExportInterface} from "../pie-chart/pie-chart";
import {pieChartDTO} from "../pie-chart/pie-chart-dto";
import {MetricChartExportInterface} from "../metric-chart/metric-chart";
import {metricChartDTO} from "../metric-chart/metric-chart-dto";
import {evolutionChartDTO} from "../evolution-chart/evolution-chart-dto";
import {EvolutionChartExportInterface} from "../evolution-chart/evolution-chart";


export const chartRangeDTO = (data: ChartRangeExportInterface): ChartRangeInterface => {

  if (!moment(data.actualDateStart).isValid()) {
    throw new ChartException('Invalid actual date start')
  }
  if (!moment(data.actualDateEnd).isValid()) {
    throw new ChartException('Invalid actual date end')
  }
  if (data.compareDateStart && !moment(data.compareDateStart).isValid()) {
    throw new ChartException('Invalid compare date start')
  }
  if (data.compareDateEnd && !moment(data.compareDateEnd).isValid()) {
    throw new ChartException('Invalid compare date end')
  }

  if (!ChartRanges[data.key]) {
    throw new ChartException('Invalid chart range')
  }
  if (!data.actualDateStart) {
    throw new ChartException('Invalid actual date start')
  }
  if (!data.actualDateEnd) {
    throw new ChartException('Invalid actual date end')
  }

  return {
    key: ChartRanges[data.key],
    actualDateStart: moment(data.actualDateStart),
    actualDateEnd: moment(data.actualDateEnd),
    compareDateStart: data?.compareDateStart ? moment(data.compareDateStart) : null,
    compareDateEnd: data?.compareDateEnd ? moment(data.compareDateEnd) : null,
  }
}

export const chartConstructPropsDTO = (data: ChartExportInterface): ChartConstructPropsInterface => {

  return {
    title: data.title,
    subtitle: data.subtitle,
    tooltip: data.tooltip,
    numberFormat: data.numberFormat,
    showLegend: data.showLegend,
    extra: data?.extra,
    messages: data?.messages,
    range: chartRangeDTO(data.range),
  }
}

export const chartDTO = (data: ChartExportInterface): ChartClasses => {

  switch (data.type) {
    case ChartTypes.Progress:
      return progressChartDTO(data as ProgressChartExportInterface)
    case ChartTypes.Pie:
      return pieChartDTO(data as PieChartExportInterface)
    case ChartTypes.Metric:
      return metricChartDTO(data as MetricChartExportInterface)
    case ChartTypes.Evolution:
      return evolutionChartDTO(data as EvolutionChartExportInterface)
    default:
      throw new ChartException('Invalid chart type')
  }

}
