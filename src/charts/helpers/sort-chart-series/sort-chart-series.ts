import { FunnelChartSerieInterface } from '../../funnel-chart';
import { PieChartSerieInterface } from '../../pie-chart';
import { ChartDirections } from '../../chart';

type SeriesTypes = FunnelChartSerieInterface | PieChartSerieInterface;
export const sortChartSeries = ({
  series,
  direction,
}: {
  series: SeriesTypes[];
  direction: ChartDirections;
}): SeriesTypes[] => {
  if (direction === ChartDirections.Neutral) {
    return series;
  }

  const sortDirection: string = direction === ChartDirections.Up ? 'asc' : 'desc';

  const result: SeriesTypes[] = series.sort((a, b) => {
    if (sortDirection === 'asc') {
      return a.value - b.value;
    }
    return b.value - a.value;
  });

  return result;
};
