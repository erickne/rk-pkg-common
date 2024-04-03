import { evolutionChartDTO } from './evolution-chart-dto';
import * as chartDTO from '../chart/chart-dto';
import { EvolutionChart, EvolutionChartSerieTypes } from './evolution-chart';
import { evolutionChartDTOMock } from './evolution-chart-dto.mock';
import { ChartDirections, ChartGroupBy, ChartTypes } from '../chart/chart';
import { ChartRanges } from '../helpers/chart-range-calculator/chart-range-calculator';

describe('evolutionChartDTO', () => {
  it('should return a EvolutionChart object with the correct values set', () => {
    // Arrange
    const data = evolutionChartDTOMock({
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
              xLabel: '2021-01-01',
              valueFormatted: 10,
            },
            {
              value: 20,
              xLabel: '2021-01-02',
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
              xLabel: '2021-01-01',
              valueFormatted: 10,
            },
            {
              value: 20,
              xLabel: '2021-01-02',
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
    const result = evolutionChartDTO(data);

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
    const spy = jest.spyOn(chartDTO, 'chartConstructPropsDTO');
    const data = evolutionChartDTOMock();

    // Act
    evolutionChartDTO(data);

    expect(spy).toHaveBeenCalledWith(data);

    // Restore the original implementation
    spy.mockRestore();
  });
});
