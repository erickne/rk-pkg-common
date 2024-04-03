import { EvolutionChart, EvolutionChartExportInterface } from './evolution-chart';
import { chartConstructPropsDTO } from '../chart/chart-dto';

export const evolutionChartDTO = (data: EvolutionChartExportInterface): EvolutionChart => {
  const chart = new EvolutionChart({
    ...chartConstructPropsDTO(data),
    direction: data.direction,
    groupBy: data.groupBy,
  });

  for (const serie of data.series) {
    chart.addSerie(serie);
  }

  return chart;
};
