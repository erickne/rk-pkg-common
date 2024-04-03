import { chartConstructPropsMock, chartNumberFormatMock } from '../chart/chart.mock';

import {
  EvolutionChart,
  EvolutionChartAddSerie,
  EvolutionChartSerieTypes,
} from './evolution-chart';
import moment from 'moment';
import { ChartDirections, ChartGroupBy, ChartNumberTypes } from '../chart/chart';
import {
  chartRangeCalculator,
  ChartRanges,
} from '../helpers/chart-range-calculator/chart-range-calculator';
import { TimeUnitsBetweenDates } from '../helpers/generate-time-units/generate-time-units';
import { ChartException } from '../chart/chart-exception';

const makeSut = () => {
  return new EvolutionChart({
    ...chartConstructPropsMock(),
    direction: ChartDirections.Up,
    groupBy: ChartGroupBy.Month,
    numberFormat: chartNumberFormatMock(),
    range: {
      key: ChartRanges.RangeP12M,
      actualDateStart: moment.utc('2021-01-01'),
      actualDateEnd: moment.utc('2021-12-31'),
      defaultGroupBy: ChartGroupBy.Month,
    },
  });
};

describe('EvolutionChart', () => {
  beforeAll(() => {});
  test('should create a chart with range', () => {
    const e = new EvolutionChart({
      ...chartConstructPropsMock(),
      direction: ChartDirections.Up,
      groupBy: ChartGroupBy.Month,
      numberFormat: chartNumberFormatMock(),
      range: chartRangeCalculator(ChartRanges.RangeP3M),
    });

    expect(e.range.actualDateStart).toBeInstanceOf(moment);
  });
  test('should create an instance of EvolutionChart with valid props', () => {
    const sut = makeSut();

    expect(sut).toBeInstanceOf(EvolutionChart);
    expect(sut.title).toBe('Test Chart');
    expect(sut.direction).toBe(ChartDirections.Up);
    expect(sut.groupBy).toBe(ChartGroupBy.Month);
    expect(sut.numberFormat).toEqual({
      type: ChartNumberTypes.Number,
      digits: 2,
    });
    expect(sut.range).toBeTruthy();
  });

  test('should add a serie to the chart when valid props are provided', () => {
    const sut = makeSut();
    const serie: EvolutionChartAddSerie = {
      name: 'Serie 1',
      color: 'blue',
      type: EvolutionChartSerieTypes.Line,
      values: [
        { value: 10, xLabel: '2021-01' },
        { value: 20, xLabel: '2021-02' },
        { value: 30, xLabel: '2021-03' },
      ],
    };

    // Act
    sut.addSerie(serie);

    // Assert
    expect(sut.series.length).toBe(1);
    expect(sut.series[0].name).toBe('Serie 1');
    expect(sut.series[0].color).toBe('blue');
    expect(sut.series[0].values.length).toBe(12);
    expect(sut.series[0].values[0].value).toBe(10);
    expect(sut.series[0].values[0].xLabel).toBe('2021-01');
    expect(sut.series[0].values[0].valueFormatted).toBe(10);
  });

  test('should add serie values as 0 if value is not provided', () => {
    const sut = makeSut();
    const serie: EvolutionChartAddSerie = {
      name: 'Serie 1',
      color: 'blue',
      type: EvolutionChartSerieTypes.Line,
      values: [
        { value: 10, xLabel: '2021-01' },
        { value: 20, xLabel: '2021-02' },
        { value: 30, xLabel: '2021-03' },
      ],
    };

    // Act
    sut.addSerie(serie);

    // Assert
    expect(sut.series.length).toBe(1);
    expect(sut.series[0].name).toBe('Serie 1');
    expect(sut.series[0].color).toBe('blue');
    expect(sut.series[0].values.length).toBe(12);
    expect(sut.series[0].values[0].value).toBe(10);
    expect(sut.series[0].values[0].xLabel).toBe('2021-01');
    expect(sut.series[0].values[0].valueFormatted).toBe(10);
    expect(sut.series[0].values[11].value).toBe(0);
    expect(sut.series[0].values[11].xLabel).toBe('2021-12');
    expect(sut.series[0].values[11].valueFormatted).toBe('');
  });

  test('should throw a ChartException when adding a serie without xAxisValues', () => {
    const sut = makeSut();

    // Define the serie to be added
    const serie = {
      name: 'Serie 1',
      color: 'blue',
      type: EvolutionChartSerieTypes.Line,
      values: [
        { value: 10, xLabel: 'Label 1' },
        { value: 20, xLabel: 'Label 2' },
        { value: 30, xLabel: 'Label 3' },
      ],
    };

    sut.xAxisValues = null;

    // Expect the ChartException to be thrown when adding the serie
    expect(() => sut.addSerie(serie)).toThrow('You must have xAxisValues before adding a serie');
  });

  test("should throw a ChartException when adding a serie with an xLabel that doesn't exist in xAxisValues", () => {
    // Create a mock of EvolutionChartConstructInterface
    const sut = makeSut();

    // Create a mock of TimeUnitsBetweenDates
    const xAxisValues: TimeUnitsBetweenDates[] = [
      { date: moment('2022-01-01'), label: 'January' },
      { date: moment('2022-02-01'), label: 'February' },
      { date: moment('2022-03-01'), label: 'March' },
    ];

    sut.setXAxisValues(xAxisValues);

    // Create a mock of EvolutionChartAddSerie with an xLabel that doesn't exist in xAxisValues
    const serie: EvolutionChartAddSerie = {
      name: 'Serie 1',
      color: 'blue',
      type: EvolutionChartSerieTypes.Area,
      values: [
        { value: 10, xLabel: 'April' },
        { value: 20, xLabel: 'May' },
        { value: 30, xLabel: 'June' },
      ],
    };

    // Expect the addSerie method to throw a ChartException
    expect(() => sut.addSerie(serie)).toThrow(ChartException);
  });
});
