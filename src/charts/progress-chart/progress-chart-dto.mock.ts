import { ProgressChartExportInterface } from './progress-chart';
import { ChartTypes } from '../chart';
import { chartExportMock } from '../chart/chart.mock';

export const progressChartDTOMock = (
  data?: Partial<ProgressChartExportInterface>,
): ProgressChartExportInterface => {
  return {
    ...chartExportMock(),
    type: ChartTypes.Progress,
    data: {
      max: 100,
      min: 0,
      value: 50,
      valueFormatted: '50',
    },
    ...data,
  };
};
