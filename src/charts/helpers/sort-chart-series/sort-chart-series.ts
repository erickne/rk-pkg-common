import { ChartDirections, ChartDirectionsTypes, ChartLabelDirections } from '../../chart/chart';
import { FunnelChartSerieInterface } from '../../funnel-chart/funnel-chart';
import { PieChartSerieInterface } from '../../pie-chart/pie-chart';

type SeriesTypes = FunnelChartSerieInterface | PieChartSerieInterface;

export const sortChartSeries = ({
  series,
  direction,
}: {
  series: SeriesTypes[];
  direction: ChartDirectionsTypes;
}): SeriesTypes[] => {
  switch (direction) {
    case ChartDirections.Up:
      return series.sort((a, b) => a.value - b.value);
    case ChartDirections.Down:
      return series.sort((a, b) => b.value - a.value);
    case ChartLabelDirections.LabelAsc:
      return series.sort((a, b) => a.name.localeCompare(b.name));
    case ChartLabelDirections.LabelDesc:
      return series.sort((a, b) => b.name.localeCompare(a.name));
    case ChartDirections.Neutral:
    default:
      return series;
  }
};
