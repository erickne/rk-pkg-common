import { chartConstructPropsDTO } from '../chart';
import { PieChart, PieChartExportInterface } from './pie-chart';

export const pieChartDTO = (data: PieChartExportInterface): PieChart => {
  const chart = new PieChart(chartConstructPropsDTO(data));

  for (const serie of data.series) {
    chart.addSerie(serie);
  }

  return chart;
};
