import * as chartDTOSpy from '../chart/chart-dto';
import { ChartDirections, ChartTypes } from '../chart/chart';
import { chartConstructPropsMock, chartNumberFormatMock } from '../chart/chart.mock';
import { MetricChart } from './metric-chart';
import { metricChartMock } from './metric-chart.mock';
import { NumberFormatTypes } from '../../helpers/number-formatter/number-formatter';

const makeSut = () => {
  return new MetricChart({
    ...chartConstructPropsMock(),
    direction: ChartDirections.Up,
    ratioNumberFormat: chartNumberFormatMock(),
  });
};

describe('MetricChart', () => {
  test('should instantiate MetricChart with ChartConstructInterface object', () => {
    const sut = makeSut();
    expect(sut).toBeInstanceOf(MetricChart);
    expect(sut.type).toBe(ChartTypes.Metric);
    expect(sut.direction).toBe(ChartDirections.Up);
  });

  test('should set value and comparison as zero', () => {
    const sut = makeSut();
    const value = 50;
    const comparisonValue = 0;
    sut.setValue({ value, comparisonValue });
    expect(sut.value).toBe(value);
    expect(sut.comparisonValue).toBe(comparisonValue);
    expect(sut.ratio.toFixed(2)).toBe('50.00');
  });

  test('should set value, comparison, and color properties of the instance - negative', () => {
    const sut = makeSut();
    const value = 50;
    const comparisonValue = 70;
    const color = 'blue';
    sut.setValue({ value, comparisonValue, color });
    expect(sut.value).toBe(value);
    expect(sut.comparisonValue).toBe(comparisonValue);
    expect(sut.ratio.toFixed(2)).toBe('-0.29');
    expect(sut.color).toBe(color);
  });

  test('should set value, comparison, and color properties of the instance - positive', () => {
    const sut = makeSut();
    const value = 50;
    const comparisonValue = 30;
    const color = 'blue';
    sut.setValue({ value, comparisonValue, color });
    expect(sut.value).toBe(value);
    expect(sut.comparisonValue).toBe(comparisonValue);
    expect(sut.ratio.toFixed(2)).toBe('0.67');
    expect(sut.color).toBe(color);
  });

  test('should return null if not comparison value is provided', () => {
    const sut = makeSut();
    const value = 50;
    sut.setValue({ value });
    expect(sut.value).toBe(value);
    expect(sut.comparisonValue).toBe(undefined);
    expect(sut.ratio).toBe(null);
  });

  it('should correctly export all properties when all fields are populated', () => {
    const sut = makeSut();

    sut.setValue({
      value: 100,
      comparisonValue: 80,
      color: 'blue',
      arrowDirection: ChartDirections.Down,
    });

    const exportedMetricChart = sut.export();

    expect(exportedMetricChart).toBeTruthy();
  });

  describe('parse', () => {
    it('should return a MetricChart object with the correct values set', () => {
      // Arrange
      const data = metricChartMock({
        ratioNumberFormat: {
          digits: 2,
          type: NumberFormatTypes.Number,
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
      const result = MetricChart.parse(data);

      // Assert
      expect(result).toBeInstanceOf(MetricChart);
      expect(result.type).toBe(ChartTypes.Metric);
      expect(result.direction).toBe(ChartDirections.Up);
      expect(result.ratio).toBe(-0.5);
      expect(result.value).toBe(50);
      expect(result.comparisonValue).toBe(100);
      expect(result.color).toBe('blue');
      expect(result.ratioNumberFormat.type).toBe(NumberFormatTypes.Number);
      expect(result.ratioNumberFormat.digits).toBe(2);
    });

    it('should call chartConstructPropsDTO with the correct values set', () => {
      // Arrange
      const spy = jest.spyOn(chartDTOSpy, 'chartConstructPropsDTO');
      const data = metricChartMock();

      // Act
      MetricChart.parse(data);

      expect(spy).toHaveBeenCalledWith(data);

      // Restore the original implementation
      spy.mockRestore();
    });
  });
});
