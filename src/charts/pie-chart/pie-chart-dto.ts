import { PieChart, PieChartExportInterface } from './pie-chart';
import { chartConstructPropsDTO } from '../chart/chart-dto';

export const pieChartDTO = (data: PieChartExportInterface): PieChart => {
  const chart = new PieChart(chartConstructPropsDTO(data));

  for (const serie of data.series) {
    chart.addSerie(serie);
  }

  return chart;
};
