import { chartConstructPropsMock, chartNumberFormatMock } from '../chart/chart.mock';
import { MetricChart } from './metric-chart';
import { ChartDirections, ChartTypes } from '../chart/chart';

const makeSut = () => {
  return new MetricChart({
    ...chartConstructPropsMock(),
    direction: ChartDirections.Up,
    ratioNumberFormat: chartNumberFormatMock(),
    // data: {
    //   value
    // }
  });
};

describe('MetricChart', () => {
  test('should instantiate MetricChart with ChartConstructInterface object', () => {
    const sut = makeSut();
    expect(sut).toBeInstanceOf(MetricChart);
    expect(sut.type).toBe(ChartTypes.Metric);
    expect(sut.direction).toBe(ChartDirections.Up);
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
});
