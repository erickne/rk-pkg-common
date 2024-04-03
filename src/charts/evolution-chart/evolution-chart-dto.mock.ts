import {
  EvolutionChartExportInterface,
  EvolutionChartSerie,
  EvolutionChartSerieTypes,
} from './evolution-chart';
import { chartExportMock } from '../chart/chart.mock';
import { ChartRanges } from '../helpers/chart-range-calculator/chart-range-calculator';
import { ChartDirections, ChartGroupBy, ChartTypes } from '../chart/chart';

export const evolutionChartDTOMock = (
  data?: Partial<EvolutionChartExportInterface>,
): EvolutionChartExportInterface => {
  return {
    ...chartExportMock(),
    range: {
      key: ChartRanges.Range7,
      actualDateStart: '2021-01-01',
      actualDateEnd: '2021-01-07',
    },
    type: ChartTypes.Evolution,
    groupBy: ChartGroupBy.Day,
    xAxisValues: [
      '2021-01-01',
      '2021-01-02',
      '2021-01-03',
      '2021-01-04',
      '2021-01-05',
      '2021-01-06',
      '2021-01-07',
    ],
    direction: ChartDirections.Up,
    series: [evolutionChartSerieMock(), evolutionChartSerieMock()],
    ...data,
  };
};

export const evolutionChartSerieMock = (data?: EvolutionChartSerie): EvolutionChartSerie => {
  return {
    name: 'Serie 1',
    color: 'blue',
    type: EvolutionChartSerieTypes.Line,
    values: [
      {
        value: 10,
        xLabel: '2021-01-01',
        valueFormatted: 10,
      },
      {
        value: 20,
        xLabel: '2021-01-02',
        valueFormatted: 20,
      },
    ],
    ...data,
  };
};
