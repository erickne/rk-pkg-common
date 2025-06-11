import { chartConstructPropsMock, chartNumberFormatMock } from '../chart/chart.mock';
import { chartRangeCalculatorMock } from '../helpers/chart-range-calculator/chart-range-calculator.mock';
import { PieChart } from './pie-chart';
import { pieChartMock } from './pie-chart.mock';
import * as chartDTOSpy from '../chart/chart-dto';
import { ChartConstructPropsInterface, ChartTypes } from '../chart/chart';

describe('PieChart', () => {
  test('should set the type property to "Pie" when creating a new instance', () => {
    const chartProps: ChartConstructPropsInterface = {
      title: 'Test Chart',
      numberFormat: chartNumberFormatMock(),
      range: chartRangeCalculatorMock(),
    };
    const pieChart = new PieChart(chartProps);

    expect(pieChart).toBeInstanceOf(PieChart);
    expect(pieChart.type).toBe(ChartTypes.Pie);
  });

  test('should update the series and totalValue properties when adding a new serie', () => {
    const pieChart = new PieChart(chartConstructPropsMock());
    const serie = {
      value: 10,
      name: 'Serie 1',
      color: 'blue',
    };
    pieChart.addSerie(serie);
    expect(pieChart.series.length).toBe(1);
    expect(pieChart.totalValue).toBe(10);
  });

  test('should add multiple series to the chart when passed an array of valid series objects', () => {
    const pieChart = new PieChart(chartConstructPropsMock());
    const series = [
      {
        value: 10,
        name: 'Series 1',
        color: 'blue',
        key: 'key1',
      },
      {
        value: 20,
        name: 'Series 2',
        color: 'red',
        key: 'key2',
      },
    ];
    pieChart.addSeries(series);
    expect(pieChart.series.length).toBe(2);
    expect(pieChart.series[0]).toEqual({
      key: 'key1',
      value: 10,
      valueFormatted: '10',
      name: 'Series 1',
      color: 'blue',
    });
    expect(pieChart.series[1]).toEqual({
      key: 'key2',
      value: 20,
      valueFormatted: '20',
      name: 'Series 2',
      color: 'red',
    });
  });

  it('should correctly export all properties when all fields are populated', () => {
    const pieChart = new PieChart(chartConstructPropsMock());

    const exportedChart = pieChart.export();

    expect(exportedChart).toBeTruthy();
  });
  describe('parse', () => {
    it('should return a PieChart object with the correct values set', () => {
      // Arrange
      const data = pieChartMock({
        series: [
          {
            key: 'a',
            name: 'Serie1',
            value: 10,
            color: 'red',
            valueFormatted: 10,
          },
          {
            key: 'b',
            name: 'Serie2',
            value: 15,
            color: 'red',
            valueFormatted: 15,
          },
        ],
      });

      // Act
      const result = PieChart.parse(data);

      // Assert
      expect(result).toBeInstanceOf(PieChart);
      expect(result.type).toBe(ChartTypes.Pie);
      expect(result.totalValue).toBe(25);
      expect(result.series.length).toBe(2);
    });

    it('should call chartConstructPropsDTO with the correct values set', () => {
      // Arrange
      const spy = jest.spyOn(chartDTOSpy, 'chartConstructPropsDTO');
      const data = pieChartMock();

      // Act
      PieChart.parse(data);

      expect(spy).toHaveBeenCalledWith(data);

      // Restore the original implementation
      spy.mockRestore();
    });
  });
});
