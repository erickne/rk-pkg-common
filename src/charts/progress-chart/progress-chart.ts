import {
  Chart,
  ChartConstructPropsInterface,
  ChartExportInterface,
  ChartInterface,
  ChartTypes,
} from '../chart/chart';
import { chartConstructPropsDTO } from '../chart/chart-dto';

export interface ProgressChartInterface {
  max: number;
  min: number;
  value: number;
  color?: string;
}

export interface ProgressChartExportInterface extends ChartExportInterface {
  data: {
    max: number;
    min: number;
    value: number;
    valueFormatted: number | string;
  };
}

export class ProgressChart extends Chart implements ProgressChartInterface, ChartInterface {
  public value: number;
  public max: number;
  public min: number;
  public color?: string;

  constructor(chartProps: ChartConstructPropsInterface) {
    super(chartProps);
    this.type = ChartTypes.Progress;
  }

  static parse(data: ProgressChartExportInterface): ProgressChart {
    const chart = new ProgressChart(chartConstructPropsDTO(data));

    chart.setValue(data.data);

    return chart;
  }

  setValue({
    value,
    max,
    color,
    min,
  }: {
    value: number;
    max: number;
    color?: string;
    min?: number;
  }) {
    this.value = value;
    this.max = max;
    this.min = min ?? 0;
    this.color = color;
    return this;
  }

  export(): ProgressChartExportInterface {
    return this.prepareExport<ProgressChartExportInterface>({
      data: {
        max: this.max,
        min: this.min,
        value: this.value,
        valueFormatted: this.formatValue(this.value),
      },
    });
  }
}
