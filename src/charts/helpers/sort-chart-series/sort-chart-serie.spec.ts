import { ChartDirections } from '../../chart';
import { sortChartSeries } from './sort-chart-series';
import { pieChartSerieMock } from '../../pie-chart/pie-chart.mock';
import { ChartLabelDirections } from '../../chart/chart';

const series = [
  pieChartSerieMock({ name: 'A', value: 3 }),
  pieChartSerieMock({ name: 'B', value: 10 }),
  pieChartSerieMock({ name: 'D', value: 5 }),
  pieChartSerieMock({ name: 'C', value: 1 }),
];

describe('sortChartSeries', () => {
  it('should sort series in ascending order when direction is Neutral', () => {
    const sortedSeries = sortChartSeries({
      series,
      direction: ChartDirections.Neutral,
    });
    expect(sortedSeries[0].value).toEqual(3);
    expect(sortedSeries[1].value).toEqual(10);
    expect(sortedSeries[2].value).toEqual(5);
    expect(sortedSeries[3].value).toEqual(1);
  });

  it('should sort series in ascending order when direction is Up', () => {
    const sortedSeries = sortChartSeries({ series, direction: ChartDirections.Up });

    expect(sortedSeries[0].value).toEqual(1);
    expect(sortedSeries[1].value).toEqual(3);
    expect(sortedSeries[2].value).toEqual(5);
    expect(sortedSeries[3].value).toEqual(10);
  });

  it('should sort series in descending order when direction is Down', () => {
    const sortedSeries = sortChartSeries({ series, direction: ChartDirections.Down });

    expect(sortedSeries[0].value).toEqual(10);
    expect(sortedSeries[1].value).toEqual(5);
    expect(sortedSeries[2].value).toEqual(3);
    expect(sortedSeries[3].value).toEqual(1);
  });

  it('should sort series in descending order when direction is LabelAsc', () => {
    const sortedSeries = sortChartSeries({ series, direction: ChartLabelDirections.LabelAsc });

    expect(sortedSeries[0].value).toEqual(3);
    expect(sortedSeries[1].value).toEqual(10);
    expect(sortedSeries[2].value).toEqual(1);
    expect(sortedSeries[3].value).toEqual(5);
  });

  it('should sort series in descending order when direction is LabelDesc', () => {
    const sortedSeries = sortChartSeries({ series, direction: ChartLabelDirections.LabelDesc });

    expect(sortedSeries[0].value).toEqual(5);
    expect(sortedSeries[1].value).toEqual(1);
    expect(sortedSeries[2].value).toEqual(10);
    expect(sortedSeries[3].value).toEqual(3);
  });

  it('should return an empty array when series is empty', () => {
    const series = [];
    const direction = ChartDirections.Up;
    const sortedSeries = sortChartSeries({ series, direction });
    expect(sortedSeries).toEqual([]);
  });
});
