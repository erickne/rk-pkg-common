import { chartConstructPropsMock } from '../chart/chart.mock';
import { FunnelChart } from './funnel-chart';
import { funnelChartMock } from './funnel-chart.mock';
import * as chartDTOSpy from '../chart/chart-dto';
import { ChartDirections, ChartTypes } from '../chart/chart';

describe('FunnelChart', () => {
  test('should set the type property to "Funnel" when creating a new instance', () => {
    const funnelChart = new FunnelChart({
      ...chartConstructPropsMock(),
      direction: ChartDirections.Neutral,
    });

    expect(funnelChart).toBeInstanceOf(FunnelChart);
    expect(funnelChart.type).toBe(ChartTypes.Funnel);
  });

  test('should update the series and totalValue properties when adding a new serie', () => {
    const funnelChart = new FunnelChart(chartConstructPropsMock());
    const serie = {
      value: 10,
      name: 'Serie 1',
      color: 'blue',
    };
    funnelChart.addSerie(serie);
    expect(funnelChart.series.length).toBe(1);
    expect(funnelChart.totalValue).toBe(10);
  });

  test('should update the series sort when adding a new serie', () => {
    const funnelChart = new FunnelChart({
      ...chartConstructPropsMock(),
      direction: ChartDirections.Up,
    });

    funnelChart.addSerie({
      value: 10,
      name: 'Serie 1',
      color: 'blue',
    });
    expect(funnelChart.series.length).toBe(1);
    expect(funnelChart.totalValue).toBe(10);

    funnelChart.addSerie({
      value: 5,
      name: 'Serie 2',
      color: 'blue',
    });

    expect(funnelChart.series.length).toBe(2);
    expect(funnelChart.series[0].value).toBe(5);
    expect(funnelChart.series[1].value).toBe(10);
    expect(funnelChart.totalValue).toBe(15);
  });

  test('should add multiple series to the chart when passed an array of valid series objects', () => {
    const funnelChart = new FunnelChart(chartConstructPropsMock());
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
    funnelChart.addSeries(series);
    expect(funnelChart.series.length).toBe(2);
    expect(funnelChart.series[0]).toEqual({
      key: 'key1',
      value: 10,
      valueFormatted: '10',
      name: 'Series 1',
      color: 'blue',
    });
    expect(funnelChart.series[1]).toEqual({
      key: 'key2',
      value: 20,
      valueFormatted: '20',
      name: 'Series 2',
      color: 'red',
    });
  });

  it('should correctly export all properties when all fields are populated', () => {
    const funnelChart = new FunnelChart({
      ...chartConstructPropsMock(),
      direction: ChartDirections.Up,
    });

    const funnelChartExport = funnelChart.export();

    expect(funnelChartExport).toBeTruthy();
  });

  describe('parse', () => {
    it('should return a FunnelChart object with the correct values set', () => {
      // Arrange
      const data = funnelChartMock({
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
      const result = FunnelChart.parse(data);

      // Assert
      expect(result).toBeInstanceOf(FunnelChart);
      expect(result.type).toBe(ChartTypes.Funnel);
      expect(result.totalValue).toBe(25);
      expect(result.series.length).toBe(2);
    });

    it('should call chartConstructPropsDTO with the correct values set', () => {
      // Arrange
      const spy = jest.spyOn(chartDTOSpy, 'chartConstructPropsDTO');
      const data = funnelChartMock();

      // Act
      FunnelChart.parse(data);

      expect(spy).toHaveBeenCalledWith(data);

      // Restore the original implementation
      spy.mockRestore();
    });
  });
});
