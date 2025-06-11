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

export interface PieChartInterface {
  type: ChartTypes;
  direction: ChartDirectionsTypes;
  series: PieChartSerieInterface[];
}

export interface PieChartExportInterface extends ChartExportInterface {
  series: PieChartSerieInterface[];
  direction: ChartDirectionsTypes;
  totalValue: number;
}

export interface PieChartConstructPropsInterface extends ChartConstructPropsInterface {
  direction?: ChartDirectionsTypes;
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
  public direction: ChartDirectionsTypes = ChartDirections.Neutral;
  public series: PieChartSerieInterface[];
  public totalValue: number = 0;

  constructor(chartProps: PieChartConstructPropsInterface) {
    super(chartProps);
    this.type = ChartTypes.Pie;
    this.direction = chartProps.direction ?? ChartDirections.Neutral;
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

  sortSeries(direction: ChartDirectionsTypes) {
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
