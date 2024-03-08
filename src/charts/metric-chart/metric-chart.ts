import {
  Chart,
  ChartConstructPropsInterface,
  ChartDirections,
  ChartExportInterface,
  ChartInterface,
  ChartNumberFormat,
  ChartTypes
} from "../chart";
import {chartNumberFormat} from "../helpers";

export interface MetricChartInterface {
  comparisonValue?: number
  value: number
  color?: string
}

interface MetricChartConstructInterface extends ChartConstructPropsInterface {
  ratioNumberFormat: ChartNumberFormat
  direction: ChartDirections
  // data: {
  //   ratio?: number
  //   ratioFormatted?: number | string
  //   comparisonValue?: number
  //   comparisonValueFormatted?: number | string
  //   color?: string
  //   value: number
  //   valueFormatted: number | string
  // },
}

export interface MetricChartExportInterface extends ChartExportInterface {
  ratioNumberFormat: ChartNumberFormat
  direction: ChartDirections
  data: {
    ratio?: number
    ratioFormatted?: number | string
    comparisonValue?: number
    comparisonValueFormatted?: number | string
    color?: string
    value: number
    valueFormatted: number | string
  },
}

export class MetricChart extends Chart implements MetricChartInterface, ChartInterface {
  public value: number
  public ratio: number
  public color?: string
  public comparisonValue?: number
  public ratioNumberFormat: ChartNumberFormat
  public direction: ChartDirections


  constructor(chartProps: MetricChartConstructInterface) {
    super(chartProps);
    this.ratioNumberFormat = chartProps.ratioNumberFormat
    this.direction = chartProps.direction
    this.type = ChartTypes.Metric
  }

  setValue({value, comparisonValue, color}: { value: number, comparisonValue?: number, color?: string }) {

    let ratio = null
    if (comparisonValue === 0) {
      // Handle the case where comparisonValue is 0 (avoid division by zero)
      ratio = value//Infinity;
    } else if (comparisonValue !== null && comparisonValue !== undefined) {
      ratio = value / comparisonValue - 1;
    }

    this.value = value
    this.comparisonValue = comparisonValue
    this.color = color
    this.ratio = ratio
    return this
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
        ratioFormatted: chartNumberFormat({value: this.ratio, numberFormat: this.ratioNumberFormat}),
        valueFormatted: this.formatValue(this.value),
        comparisonValueFormatted: this.formatValue(this.comparisonValue),
      },
    })
  }
}
