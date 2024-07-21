import {
  Chart,
  chartConstructPropsDTO,
  ChartConstructPropsInterface,
  ChartDirections,
  ChartExportInterface,
  ChartInterface,
  ChartTypes,
} from '../chart';
import { sortChartSeries } from '../helpers/sort-chart-series/sort-chart-series';
import { RandomGenerator } from '../../helpers/random-generator/random-generator';

export interface PieChartInterface {
  type: ChartTypes;
  direction: ChartDirections;
  series: PieChartSerieInterface[];
}

export interface PieChartExportInterface extends ChartExportInterface {
  series: PieChartSerieInterface[];
  direction: ChartDirections;
  totalValue: number;
}

export interface PieChartConstructPropsInterface extends ChartConstructPropsInterface {
  direction?: ChartDirections;
}
export interface PieChartSerieInterface {
  key: string;
  name: string;
  color: string;
  value: number;
  valueFormatted: number | string;
}

interface PieChartAddSerieInterface {
  value: number;
  name: string;
  color: string;
  key?: string;
}

export class PieChart extends Chart implements PieChartInterface, ChartInterface {
  public direction: ChartDirections = ChartDirections.Neutral;
  public series: PieChartSerieInterface[];
  public totalValue: number = 0;

  constructor(chartProps: PieChartConstructPropsInterface) {
    super(chartProps);
    this.type = ChartTypes.Pie;
  }

  static parse(data: PieChartExportInterface): PieChart {
    const chart = new PieChart(chartConstructPropsDTO(data));

    for (const serie of data.series) {
      chart.addSerie(serie);
    }

    return chart;
  }

  addSerie({ value, name, color, key }: PieChartAddSerieInterface) {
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

  sortSeries(direction: ChartDirections) {
    this.series = sortChartSeries({
      series: this.series,
      direction: direction,
    });
    return this;
  }

  addSeries(series: PieChartAddSerieInterface[]) {
    for (const serie of series) {
      this.addSerie(serie);
    }
    return this;
  }

  export(): PieChartExportInterface {
    return this.prepareExport<PieChartExportInterface>({
      series: this.series,
      direction: this.direction,
      totalValue: this.totalValue,
    });
  }
}
