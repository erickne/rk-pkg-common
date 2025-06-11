import { FunnelChartExportInterface, FunnelChartSerieInterface } from './funnel-chart';
import { chartExportMock } from '../chart/chart.mock';
import { faker } from '@faker-js/faker';
import { ChartDirections, ChartTypes } from '../chart/chart';

export const funnelChartMock = (
  data?: Partial<FunnelChartExportInterface>,
): FunnelChartExportInterface => {
  const series = data?.series || [funnelChartSerieMock(), funnelChartSerieMock()];
  return {
    ...chartExportMock(),
    direction: ChartDirections.Neutral,
    type: ChartTypes.Funnel,
    series,
    totalValue: series.reduce((acc, serie) => acc + serie.value, 0),
    ...data,
  };
};

export const funnelChartSerieMock = (
  data?: Partial<FunnelChartSerieInterface>,
): FunnelChartSerieInterface => {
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
