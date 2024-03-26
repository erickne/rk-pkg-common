import {
  ChartConstructPropsInterface,
  ChartExportInterface,
  ChartNumberFormat,
  ChartNumberTypes,
  ChartTypes,
} from './chart';
import {
  chartRangeCalculatorMock,
  chartRangeExportMock,
} from '../helpers/chart-range-calculator/chart-range-calculator.mock';

export const chartNumberFormatMock = (): ChartNumberFormat => {
  return {
    digits: 2,
    type: ChartNumberTypes.Number,
  };
};

export const chartConstructPropsMock = (): ChartConstructPropsInterface => {
  return {
    title: 'Test Chart',
    showLegend: false,
    subtitle: 'subtitle',
    numberFormat: chartNumberFormatMock(),
    range: chartRangeCalculatorMock(),
    extra: {
      v: 1,
    },
  };
};

export const chartExportMock = (data?: Partial<ChartExportInterface>): ChartExportInterface => {
  return {
    type: ChartTypes.Metric,
    title: 'Test Chart',
    showLegend: false,
    subtitle: 'subtitle',
    numberFormat: chartNumberFormatMock(),
    range: chartRangeExportMock(),
    extra: {
      v: 1,
    },
    ...data,
  };
};
