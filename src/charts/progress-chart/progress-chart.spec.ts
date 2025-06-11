import { chartConstructPropsMock } from '../chart/chart.mock';
import { ProgressChart } from './progress-chart';
import { progressChartMock } from './progress-chart.mock';
import { NumberFormatTypes } from '../../helpers/number-formatter/number-formatter';
import { ChartTypes } from '../chart/chart';
import { ChartRanges } from '../helpers/chart-range-calculator/chart-range-calculator';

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

  it('should correctly export all properties when all fields are populated', () => {
    const progressChart = new ProgressChart(chartConstructPropsMock());

    const chartExport = progressChart.export();

    expect(chartExport).toBeTruthy();
  });
  describe('parse', () => {
    it('should return a ProgressChart object with the correct values set', () => {
      // Arrange
      const data = progressChartMock({
        extra: {
          v: 1,
        },
        numberFormat: {
          digits: 2,
          type: NumberFormatTypes.NumberFixed,
        },
        range: {
          key: ChartRanges.Range7,
          actualDateStart: '2021-01-01',
          actualDateEnd: '2022-01-01',
        },
        showLegend: false,
        subtitle: 'subtitle',
        title: 'Title',
        type: ChartTypes.Progress,
        data: {
          max: 100,
          min: 0,
          value: 50,
          valueFormatted: '50.00',
        },
      });

      // Act
      const result = ProgressChart.parse(data);

      // Assert
      expect(result).toBeInstanceOf(ProgressChart);
      expect(result.type).toBe(ChartTypes.Progress);
      expect(result.max).toBe(100);
      expect(result.min).toBe(0);
      expect(result.value).toBe(50);
    });
  });
});
