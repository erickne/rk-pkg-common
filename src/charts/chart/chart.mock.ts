import {ChartConstructPropsInterface, ChartExportInterface, ChartTypes,} from './chart';
import {
  chartRangeCalculatorMock,
  chartRangeExportMock,
} from '../helpers/chart-range-calculator/chart-range-calculator.mock';
import {NumberFormatInterface, NumberFormatTypes} from "../../helpers/number-formatter/number-formatter";

export const chartNumberFormatMock = (): NumberFormatInterface => {
  return {
    digits: 2,
    type: NumberFormatTypes.Number,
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
