import { pieChartDTO } from './pie-chart-dto';
import * as chartDTO from '../chart/chart-dto';
import { pieChartDTOMock } from './pie-chart-dto.mock';
import { PieChart } from './pie-chart';
import { ChartTypes } from '../chart/chart';

describe('pieChartDTO', () => {
  it('should return a PieChart object with the correct values set', () => {
    // Arrange
    const data = pieChartDTOMock({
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
    const result = pieChartDTO(data);

    // Assert
    expect(result).toBeInstanceOf(PieChart);
    expect(result.type).toBe(ChartTypes.Pie);
    expect(result.totalValue).toBe(25);
    expect(result.series.length).toBe(2);
  });

  it('should call chartConstructPropsDTO with the correct values set', () => {
    // Arrange
    const spy = jest.spyOn(chartDTO, 'chartConstructPropsDTO');
    const data = pieChartDTOMock();

    // Act
    pieChartDTO(data);

    expect(spy).toHaveBeenCalledWith(data);

    // Restore the original implementation
    spy.mockRestore();
  });
});
