import { chartRangeCalculator, ChartRangeInterface, ChartRanges } from './chart-range-calculator';
import { ChartRangeExportInterface } from '../../chart/chart';

export const chartRangeCalculatorMock = (): ChartRangeInterface => {
  return chartRangeCalculator(ChartRanges.Range365);
};

export const chartRangeExportMock = (): ChartRangeExportInterface => {
  return {
    key: ChartRanges.Range7,
    actualDateStart: '2021-01-08',
    actualDateEnd: '2021-01-14',
    compareDateStart: '2021-01-01',
    compareDateEnd: '2021-01-07',
  };
};
