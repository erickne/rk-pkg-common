import { ProgressChart, ProgressChartExportInterface } from './progress-chart';
import { chartConstructPropsDTO } from '../chart/chart-dto';

export const progressChartDTO = (data: ProgressChartExportInterface): ProgressChart => {
  const chart = new ProgressChart(chartConstructPropsDTO(data));

  chart.setValue(data.data);

  return chart;
};
