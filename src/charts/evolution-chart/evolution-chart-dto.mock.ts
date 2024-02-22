import {EvolutionChartExportInterface, EvolutionChartSerie, EvolutionChartSerieTypes} from "./evolution-chart";
import {ChartDirections, ChartGroupBy, ChartTypes} from "../chart/chart";
import {chartExportMock} from "../chart/chart.mock";
import {ChartRanges} from "../helpers/chart-range-calculator/chart-range-calculator";

export const evolutionChartDTOMock = (data?: Partial<EvolutionChartExportInterface>): EvolutionChartExportInterface => {

  return {
    ...chartExportMock(),
    range: {
      key: ChartRanges.Range7,
      actualDateStart: '2021-01-01',
      actualDateEnd: '2021-01-07',
    },
    type: ChartTypes.Evolution,
    groupBy: ChartGroupBy.Day,
    xAxisValues: ['2021-01-01', '2021-02-01'],
    direction: ChartDirections.Up,
    series: [
      evolutionChartSerieMock(),
      evolutionChartSerieMock(),
    ],
    ...data
  };
}

export const evolutionChartSerieMock = (data?: EvolutionChartSerie): EvolutionChartSerie => {
  return {
    name: 'Serie 1',
    color: 'blue',
    type: EvolutionChartSerieTypes.Line,
    values: [{
      value: 10,
      xLabel: '2021-01-01',
      valueFormatted: 10
    }, {
      value: 20,
      xLabel: '2021-01-02',
      valueFormatted: 20
    }],
    ...data
  }
}
