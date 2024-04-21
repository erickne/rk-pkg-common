import moment from 'moment';
import { EvolutionChart, EvolutionChartExportInterface } from '../evolution-chart/evolution-chart';
import { ProgressChart, ProgressChartExportInterface } from '../progress-chart/progress-chart';
import { PieChart, PieChartExportInterface } from '../pie-chart/pie-chart';
import { MetricChart, MetricChartExportInterface } from '../metric-chart/metric-chart';
import { ChartRangeInterface } from '../helpers/chart-range-calculator/chart-range-calculator';
import { chartNumberFormat } from '../helpers/chart-number-format/chart-number-format';

export type ChartExportInterfaces =
  | ChartExportInterface
  | ProgressChartExportInterface
  | PieChartExportInterface
  | MetricChartExportInterface
  | EvolutionChartExportInterface;
export type ChartClasses = ProgressChart | MetricChart | PieChart | EvolutionChart;

export enum ChartTypes {
  Metric = 'Metric',
  Progress = 'Progress',
  Pie = 'Pie',
  Evolution = 'Evolution',
}

export enum ChartMessageTypes {
  Success = 'Success',
  Warning = 'Warning',
  Error = 'Error',
  Info = 'Info',
}

export interface ChartConstructPropsInterface {
  title: string;
  subtitle?: string;
  tooltip?: string;
  numberFormat: ChartNumberFormat;
  showLegend?: boolean;
  messages?: ChartMessage[];
  range: ChartRangeInterface;
  extra?: any;
}

export interface ChartExportInterface {
  type: ChartTypes;
  numberFormat: ChartNumberFormat;
  messages?: ChartMessage[];
  title: string;
  subtitle?: string;
  tooltip?: string;
  showLegend: boolean;
  extra: any;
  range: ChartRangeExportInterface;
}

export interface ChartRangeExportInterface {
  key: string;
  actualDateStart: string;
  actualDateEnd: string;
  compareDateStart?: string;
  compareDateEnd?: string;
}

export enum ChartNumberTypes {
  Number = 'number',
  NumberFixed = 'number-fixed',
  Currency = 'currency',
  Percentage = 'percentage',
}

export enum ChartDirections {
  Up = 'Up',
  Down = 'Down',
  Neutral = 'Neutral',
}

export enum ChartGroupBy {
  Day = 'Day',
  Month = 'Month',
  Year = 'Year',
}

export interface ChartNumberFormat {
  digits: number;
  type: ChartNumberTypes;
  currencyPrefix?: string;
  suffix?: string;
}

export interface ChartMessage {
  message: string;
  type: ChartMessageTypes;
}

export interface ChartInterface {
  type: ChartTypes;
  numberFormat: ChartNumberFormat;
  export: () => any;
}

export class Chart {
  public type: ChartTypes;
  public messages: ChartMessage[] = [];
  public numberFormat: ChartNumberFormat;
  public extra: any;
  public title: string;
  public tooltip: string;
  public subtitle: string;
  public showLegend: boolean = true;
  public range: ChartRangeInterface;

  constructor(props: ChartConstructPropsInterface) {
    for (const key in props) {
      // eslint-disable-next-line
      if (this.hasOwnProperty(key) && typeof this[key] !== 'function') {
        this[key] = props[key];
      }
    }
  }

  addMessage({ message, type }: { message: string; type: ChartMessageTypes }) {
    this.messages.push({ message, type });
    return this;
  }

  setTooltip(tooltip: string) {
    this.tooltip = tooltip;
    return this;
  }

  setNumberFormat(numberFormat: ChartNumberFormat) {
    this.numberFormat = numberFormat;
    return this;
  }

  formatValue(value: number): string | number {
    return chartNumberFormat({ value, numberFormat: this.numberFormat });
  }

  generateRandomKey(): string {
    return Math.random().toString(36).substring(2, 15);
  }

  setExtra(extra: any) {
    this.extra = extra;
    return this;
  }

  rangeExport(): ChartRangeExportInterface | null {
    if (!this?.range) return null;

    const { key, actualDateStart, actualDateEnd, compareDateStart, compareDateEnd } = this.range;

    return {
      key: key,
      actualDateStart: moment(actualDateStart).format('YYYY-MM-DD HH:mm:ss'),
      actualDateEnd: moment(actualDateEnd).format('YYYY-MM-DD HH:mm:ss'),
      compareDateStart: compareDateStart
        ? moment(compareDateStart).format('YYYY-MM-DD HH:mm:ss')
        : null,
      compareDateEnd: compareDateEnd ? moment(compareDateEnd).format('YYYY-MM-DD HH:mm:ss') : null,
    };
  }

  prepareExport<P>(data: any): ChartExportInterface & P {
    return {
      type: this.type,
      title: this.title,
      subtitle: this.subtitle,
      showLegend: this.showLegend,
      numberFormat: this.numberFormat,
      messages: this.messages,
      extra: this.extra,
      tooltip: this.tooltip,
      range: this.rangeExport(),
      ...data,
    };
  }
}
