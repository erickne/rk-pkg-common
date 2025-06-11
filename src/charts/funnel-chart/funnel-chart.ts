import { sortChartSeries } from '../helpers/sort-chart-series/sort-chart-series';
import { RandomGenerator } from '../../helpers/random-generator/random-generator';
import {
  Chart,
  ChartConstructPropsInterface,
  ChartDirections,
  ChartDirectionsTypes,
  ChartExportInterface,
  ChartInterface,
  ChartTypes,
} from '../chart/chart';
import { chartConstructPropsDTO } from '../chart/chart-dto';

export interface FunnelChartInterface {
  type: ChartTypes;
  direction: ChartDirectionsTypes;
  series: FunnelChartSerieInterface[];
}

export interface FunnelChartConstructPropsInterface extends ChartConstructPropsInterface {
  direction?: ChartDirectionsTypes;
}

export interface FunnelChartExportInterface extends ChartExportInterface {
  series: FunnelChartSerieInterface[];
  direction: ChartDirectionsTypes;
  totalValue: number;
}

export interface FunnelChartSerieInterface {
  key: string;
  name: string;
  color: string;
  value: number;
  valueFormatted: number | string;
}

interface FunnelChartAddSerieInterface {
  value: number;
  name: string;
  color: string;
  key?: string;
}

export class FunnelChart extends Chart implements FunnelChartInterface, ChartInterface {
  public direction: ChartDirectionsTypes = ChartDirections.Neutral;
  public series: FunnelChartSerieInterface[];
  public totalValue: number = 0;

  constructor(chartProps: FunnelChartConstructPropsInterface) {
    super(chartProps);
    this.type = ChartTypes.Funnel;
    this.direction = chartProps.direction ?? ChartDirections.Neutral;
  }

  static parse(data: FunnelChartExportInterface): FunnelChart {
    const chart = new FunnelChart({
      ...chartConstructPropsDTO(data),
      direction: data.direction,
    });

    for (const serie of data.series) {
      chart.addSerie(serie);
    }

    return chart;
  }

  addSerie({ value, name, color, key }: FunnelChartAddSerieInterface) {
    const data = {
      key: key ?? RandomGenerator.generateString(),
      value,
      valueFormatted: this.formatValue(value),
      name,
      color,
    };
    if (this.series?.length) {
      this.series.push(data);
    } else {
      this.series = [data];
    }

    this.sortSeries(this.direction);

    this.totalValue += value;
    return this;
  }

  addSeries(series: FunnelChartAddSerieInterface[]) {
    for (const serie of series) {
      this.addSerie(serie);
    }
    return this;
  }

  sortSeries(direction: ChartDirectionsTypes) {
    this.series = sortChartSeries({
      series: this.series,
      direction: direction,
    });
    return this;
  }

  export(): FunnelChartExportInterface {
    return this.prepareExport<FunnelChartExportInterface>({
      series: this.series,
      totalValue: this.totalValue,
    });
  }
}
