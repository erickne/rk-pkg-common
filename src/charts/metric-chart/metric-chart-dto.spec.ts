import { metricChartDTO } from './metric-chart-dto';
import * as chartDTO from '../chart/chart-dto';
import { metricChartDTOMock } from './metric-chart-dto.mock';
import { MetricChart } from './metric-chart';
import { ChartDirections, ChartNumberTypes, ChartTypes } from '../chart/chart';

describe('metricChartDTO', () => {
  it('should return a MetricChart object with the correct values set', () => {
    // Arrange
    const data = metricChartDTOMock({
      ratioNumberFormat: {
        digits: 2,
        type: ChartNumberTypes.Number,
      },
      direction: ChartDirections.Up,
      data: {
        ratio: 0.5,
        ratioFormatted: '50%',
        comparisonValue: 100,
        comparisonValueFormatted: 100,
        color: 'blue',
        value: 50,
        valueFormatted: 50,
      },
    });

    // Act
    const result = metricChartDTO(data);

    // Assert
    expect(result).toBeInstanceOf(MetricChart);
    expect(result.type).toBe(ChartTypes.Metric);
    expect(result.direction).toBe(ChartDirections.Up);
    expect(result.ratio).toBe(-0.5);
    expect(result.value).toBe(50);
    expect(result.comparisonValue).toBe(100);
    expect(result.color).toBe('blue');
    expect(result.ratioNumberFormat.type).toBe(ChartNumberTypes.Number);
    expect(result.ratioNumberFormat.digits).toBe(2);
  });

  it('should call chartConstructPropsDTO with the correct values set', () => {
    // Arrange
    const spy = jest.spyOn(chartDTO, 'chartConstructPropsDTO');
    const data = metricChartDTOMock();

    // Act
    metricChartDTO(data);

    expect(spy).toHaveBeenCalledWith(data);

    // Restore the original implementation
    spy.mockRestore();
  });
});
