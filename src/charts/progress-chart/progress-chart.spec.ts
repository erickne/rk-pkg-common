import { chartConstructPropsMock } from '../chart/chart.mock';
import { ProgressChart } from './progress-chart';
import { ChartTypes } from '../chart/chart';

describe('ProgressChart', () => {
  test('should instantiate ProgressChart with ChartConstructInterface object', () => {
    const progressChart = new ProgressChart(chartConstructPropsMock());
    expect(progressChart).toBeInstanceOf(ProgressChart);
    expect(progressChart.type).toBe(ChartTypes.Progress);
  });

  // ProgressChart's setValue method sets the value, max, min, and color properties of the instance
  test('should set value, max, min, and color properties of the instance', () => {
    const progressChart = new ProgressChart(chartConstructPropsMock());
    const value = 50;
    const max = 100;
    const min = 0;
    const color = 'blue';
    progressChart.setValue({ value, max, min, color });
    expect(progressChart.value).toBe(value);
    expect(progressChart.max).toBe(max);
    expect(progressChart.min).toBe(min);
    expect(progressChart.color).toBe(color);
  });

  // ProgressChart's setValue method sets the min property to 0 if it is not provided
  test('should set min property to 0 if not provided', () => {
    const progressChart = new ProgressChart(chartConstructPropsMock());
    const value = 50;
    const max = 100;
    progressChart.setValue({ value, max });
    expect(progressChart.min).toBe(0);
  });
});
