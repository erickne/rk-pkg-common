import {
  Chart,
  ChartConstructPropsInterface,
  ChartDirections,
  ChartExportInterface,
  ChartInterface,
  ChartTypes,
} from '../chart/chart';
import { NumberFormatFactory } from '../../helpers/number-format-factory/number-format-factory';
import { chartConstructPropsDTO } from '../chart/chart-dto';
import {
  NumberFormatInterface,
  NumberFormatter,
} from '../../helpers/number-formatter/number-formatter';
import {
  chartRangeCalculator,
  ChartRanges,
} from '../helpers/chart-range-calculator/chart-range-calculator';

export interface MetricChartInterface {
  comparisonValue?: number;
  value: number;
  arrowDirection?: ChartDirections;
  color?: string;
}

interface MetricChartConstructInterface extends Omit<ChartConstructPropsInterface, 'numberFormat'> {
  numberFormat?: NumberFormatInterface;
  ratioNumberFormat?: NumberFormatInterface;
  direction?: ChartDirections;
}

export interface MetricChartExportInterface extends ChartExportInterface {
  ratioNumberFormat: NumberFormatInterface;
  direction: ChartDirections;
  data: {
    ratio?: number;
    ratioFormatted?: number | string;
    comparisonValue?: number;
    comparisonValueFormatted?: number | string;
    color?: string;
    value: number;
    valueFormatted: number | string;
    arrowDirection?: ChartDirections;
  };
}

export class MetricChart extends Chart implements MetricChartInterface, ChartInterface {
  public value: number;
  public ratio: number;
  public color?: string;
  public comparisonValue?: number;
  public ratioNumberFormat: NumberFormatInterface;
  public direction: ChartDirections;
  public arrowDirection: ChartDirections;

  constructor(chartProps: MetricChartConstructInterface) {
    const numberFormat = chartProps?.numberFormat ?? NumberFormatFactory.numberFixedFactory(2);

    super({
      ...chartProps,
      numberFormat,
    });

    const { direction, ratioNumberFormat } = chartProps;

    this.ratioNumberFormat = ratioNumberFormat ?? NumberFormatFactory.percentageFactory(2);

    this.direction = direction ?? ChartDirections.Up;

    this.type = ChartTypes.Metric;
  }

  static parse(data: MetricChartExportInterface): MetricChart {
    const chart = new MetricChart({
      ...chartConstructPropsDTO(data),
      direction: data.direction,
      ratioNumberFormat: data.ratioNumberFormat,
    });

    chart.setValue(data.data);

    return chart;
  }

  setValue({
    value,
    comparisonValue,
    color,
    arrowDirection,
  }: {
    value: number;
    comparisonValue?: number;
    color?: string;
    arrowDirection?: ChartDirections;
  }) {
    let ratio = null;
    if (comparisonValue === 0) {
      // Handle the case where comparisonValue is 0 (avoid division by zero)
      ratio = value; //Infinity;
    } else if (comparisonValue !== null && comparisonValue !== undefined) {
      ratio = value / comparisonValue - 1;
    }

    this.value = value;
    this.comparisonValue = comparisonValue;
    this.color = color;
    this.ratio = ratio;
    this.arrowDirection = arrowDirection;
    return this;
  }

  export(): MetricChartExportInterface {
    return this.prepareExport<MetricChartExportInterface>({
      direction: this.direction,
      ratioNumberFormat: this.ratioNumberFormat,
      data: {
        color: this.color,
        value: this.value,
        comparisonValue: this.comparisonValue ?? (this.comparisonValue === 0 ? 0 : null),
        ratio: this.ratio,
        ratioFormatted: NumberFormatter.format(this.ratio, this.ratioNumberFormat),
        valueFormatted: this.formatValue(this.value),
        comparisonValueFormatted: this.formatValue(this.comparisonValue),
        arrowDirection: this.arrowDirection,
      },
    });
  }
}

new MetricChart({
  title: '',
  range: chartRangeCalculator(ChartRanges.Range7),
}).setValue({ value: 50 });
