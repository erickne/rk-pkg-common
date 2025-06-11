import { PieChartExportInterface, PieChartSerieInterface } from './pie-chart';
import { chartExportMock } from '../chart/chart.mock';
import { faker } from '@faker-js/faker';
import { ChartDirections, ChartTypes } from '../chart/chart';

export const pieChartMock = (data?: Partial<PieChartExportInterface>): PieChartExportInterface => {
  const series = data?.series || [pieChartSerieMock(), pieChartSerieMock()];
  return {
    ...chartExportMock(),
    type: ChartTypes.Pie,
    direction: ChartDirections.Neutral,
    series,
    totalValue: series.reduce((acc, serie) => acc + serie.value, 0),
    ...data,
  };
};

export const pieChartSerieMock = (
  data?: Partial<PieChartSerieInterface>,
): PieChartSerieInterface => {
  const value = faker.number.int({ min: 50, max: 1000 });
  return {
    key: faker.string.uuid(),
    name: faker.commerce.productName(),
    value,
    color: faker.color.human(),
    valueFormatted: value,
    ...data,
  };
};
