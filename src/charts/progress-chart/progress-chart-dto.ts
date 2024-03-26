import { chartConstructPropsDTO } from '../chart';
import { ProgressChart, ProgressChartExportInterface } from './progress-chart';

export const progressChartDTO = (data: ProgressChartExportInterface): ProgressChart => {
  const chart = new ProgressChart(chartConstructPropsDTO(data));

  chart.setValue(data.data);

  return chart;
};
