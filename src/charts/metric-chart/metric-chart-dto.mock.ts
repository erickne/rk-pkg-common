import { MetricChartExportInterface } from './metric-chart';
import { chartExportMock, chartNumberFormatMock } from '../chart/chart.mock';
import { ChartDirections, ChartTypes } from '../chart/chart';

export const metricChartDTOMock = (
  data?: Partial<MetricChartExportInterface>,
): MetricChartExportInterface => {
  return {
    ...chartExportMock(),
    type: ChartTypes.Metric,
    ratioNumberFormat: chartNumberFormatMock(),
    direction: ChartDirections.Up,
    data: {
      ratio: 0.5,
      ratioFormatted: '50%',
      comparisonValue: 100,
      comparisonValueFormatted: 100,
      color: 'blue',
      value: 50,
      valueFormatted: 50,
      arrowDirection: ChartDirections.Up,
    },
    ...data,
  };
};
