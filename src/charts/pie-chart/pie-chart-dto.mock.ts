import { PieChartExportInterface } from './pie-chart';
import { ChartTypes } from '../chart';
import { chartExportMock } from '../chart/chart.mock';

export const pieChartDTOMock = (
  data?: Partial<PieChartExportInterface>,
): PieChartExportInterface => {
  return {
    ...chartExportMock(),
    type: ChartTypes.Pie,
    series: [
      {
        key: 'a',
        name: 'Serie1',
        value: 10,
        color: 'red',
        valueFormatted: 10,
      },
      {
        key: 'b',
        name: 'Serie2',
        value: 15,
        color: 'red',
        valueFormatted: 15,
      },
    ],
    totalValue: 25,
    ...data,
  };
};
