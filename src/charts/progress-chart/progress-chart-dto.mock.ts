import { ProgressChartExportInterface } from './progress-chart';
import { chartExportMock } from '../chart/chart.mock';
import { ChartTypes } from '../chart/chart';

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
