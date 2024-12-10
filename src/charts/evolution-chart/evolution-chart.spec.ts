import { chartConstructPropsMock, chartNumberFormatMock } from '../chart/chart.mock';
import * as chartDTOSpy from '../chart/chart-dto';

import {
  EvolutionChart,
  EvolutionChartAddSerie,
  EvolutionChartSerieTypes,
} from './evolution-chart';
import moment from 'moment';
import { ChartDirections, ChartGroupBy, ChartTypes } from '../chart/chart';
import {
  chartRangeCalculator,
  ChartRanges,
} from '../helpers/chart-range-calculator/chart-range-calculator';
import { TimeUnitsBetweenDates } from '../helpers/generate-time-units/generate-time-units';
import { ChartException } from '../chart/chart-exception';
import { evolutionChartMock } from './evolution-chart.mock';
import { NumberFormatTypes } from '../../helpers/number-formatter/number-formatter';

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
      type: NumberFormatTypes.Number,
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
        { value: 10, xLabel: '01/21' },
        { value: 20, xLabel: '02/21' },
        { value: 30, xLabel: '03/21' },
      ],
    };
    console.log(sut.xAxisValues);
    // Act
    sut.addSerie(serie);

    // Assert
    expect(sut.series.length).toBe(1);
    expect(sut.series[0].name).toBe('Serie 1');
    expect(sut.series[0].color).toBe('blue');
    expect(sut.series[0].values.length).toBe(12);
    expect(sut.series[0].values[0].value).toBe(10);
    expect(sut.series[0].values[0].xLabel).toBe('01/21');
    expect(sut.series[0].values[0].valueFormatted).toBe('10');
  });

  test('should add serie values as 0 if value is not provided', () => {
    const sut = makeSut();
    const serie: EvolutionChartAddSerie = {
      name: 'Serie 1',
      color: 'blue',
      type: EvolutionChartSerieTypes.Line,
      values: [
        { value: 10, xLabel: '01/21' },
        { value: 20, xLabel: '02/21' },
        { value: 30, xLabel: '03/21' },
      ],
    };
    console.log(sut.xAxisValues);
    // Act
    sut.addSerie(serie);

    // Assert
    expect(sut.series.length).toBe(1);
    expect(sut.series[0].name).toBe('Serie 1');
    expect(sut.series[0].color).toBe('blue');
    expect(sut.series[0].values.length).toBe(12);
    expect(sut.series[0].values[0].value).toBe(10);
    expect(sut.series[0].values[0].xLabel).toBe('01/21');
    expect(sut.series[0].values[0].valueFormatted).toBe('10');
    expect(sut.series[0].values[11].value).toBe(0);
    expect(sut.series[0].values[11].xLabel).toBe('12/21');
    expect(sut.series[0].values[11].valueFormatted).toBe('0');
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

  it('should correctly export all properties when all fields are populated', () => {
    const sut = makeSut();

    const chartExport = sut.export();

    expect(chartExport).toBeTruthy();
  });

  describe('parse', () => {
    it('should return a EvolutionChart object with the correct values set', () => {
      // Arrange
      const data = evolutionChartMock({
        groupBy: ChartGroupBy.Day,
        direction: ChartDirections.Up,
        series: [
          {
            name: 'Serie 1',
            color: 'blue',
            type: EvolutionChartSerieTypes.Line,
            values: [
              {
                value: 10,
                xLabel: '01/01/21',
                valueFormatted: 10,
              },
              {
                value: 20,
                xLabel: '02/01/21',
                valueFormatted: 20,
              },
            ],
          },
          {
            name: 'Serie 2',
            color: 'blue',
            type: EvolutionChartSerieTypes.Line,
            values: [
              {
                value: 10,
                xLabel: '01/01/21',
                valueFormatted: 10,
              },
              {
                value: 20,
                xLabel: '02/01/21',
                valueFormatted: 20,
              },
            ],
          },
        ],
        range: {
          key: ChartRanges.Range7,
          actualDateStart: '2021-01-01',
          actualDateEnd: '2021-01-07',
        },
      });

      // Act
      const result = EvolutionChart.parse(data);

      // Assert
      expect(result).toBeInstanceOf(EvolutionChart);
      expect(result.type).toBe(ChartTypes.Evolution);
      expect(result.direction).toBe(ChartDirections.Up);
      expect(result.series.length).toBe(2);

      expect(result.xAxisValues[0].date.format('YYYY-MM-DD')).toBe('2021-01-01');
      expect(result.xAxisValues[1].date.format('YYYY-MM-DD')).toBe('2021-01-02');
      expect(result.xAxisValues[2].date.format('YYYY-MM-DD')).toBe('2021-01-03');
      expect(result.xAxisValues[3].date.format('YYYY-MM-DD')).toBe('2021-01-04');
      expect(result.xAxisValues[4].date.format('YYYY-MM-DD')).toBe('2021-01-05');
      expect(result.xAxisValues[5].date.format('YYYY-MM-DD')).toBe('2021-01-06');
      expect(result.xAxisValues[6].date.format('YYYY-MM-DD')).toBe('2021-01-07');
    });

    it('should call chartConstructPropsDTO with the correct values set', () => {
      // Arrange
      const spy = jest.spyOn(chartDTOSpy, 'chartConstructPropsDTO');
      const data = evolutionChartMock();

      // Act
      EvolutionChart.parse(data);

      expect(spy).toHaveBeenCalledWith(data);

      // Restore the original implementation
      spy.mockRestore();
    });
  });
});
