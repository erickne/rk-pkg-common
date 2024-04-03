import {
  Chart,
  ChartConstructPropsInterface,
  ChartExportInterface,
  ChartInterface,
  ChartTypes,
} from '../chart/chart';
import { chartConstructPropsDTO } from '../chart/chart-dto';

export interface PieChartInterface {
  type: ChartTypes;
  series: PieChartSerieInterface[];
}

export interface PieChartExportInterface extends ChartExportInterface {
  series: PieChartSerieInterface[];
  totalValue: number;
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
  public series: PieChartSerieInterface[];
  public totalValue: number = 0;

  constructor(chartProps: ChartConstructPropsInterface) {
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
      key: key ?? this.generateRandomKey(),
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
    this.totalValue += value;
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
      totalValue: this.totalValue,
    });
  }
}
