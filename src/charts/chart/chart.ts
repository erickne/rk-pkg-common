import moment from 'moment';
import {
  NumberFormatInterface,
  NumberFormatter,
} from '../../helpers/number-formatter/number-formatter';
import { ProgressChart, ProgressChartExportInterface } from '../progress-chart/progress-chart';
import { PieChart, PieChartExportInterface } from '../pie-chart/pie-chart';
import { MetricChart, MetricChartExportInterface } from '../metric-chart/metric-chart';
import { EvolutionChart, EvolutionChartExportInterface } from '../evolution-chart/evolution-chart';
import { ChartRangeInterface } from '../helpers/chart-range-calculator/chart-range-calculator';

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
  Funnel = 'Funnel',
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
  numberFormat: NumberFormatInterface;
  showLegend?: boolean;
  messages?: ChartMessage[];
  range: ChartRangeInterface;
  extra?: any;
}

export interface ChartExportInterface {
  type: ChartTypes;
  numberFormat: NumberFormatInterface;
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

export enum ChartDirections {
  Up = 'Up',
  Down = 'Down',
  Neutral = 'Neutral',
}

export enum ChartLabelDirections {
  LabelAsc = 'LabelAsc',
  LabelDesc = 'LabelDesc',
}

export type ChartDirectionsTypes = ChartLabelDirections | ChartDirections;

export enum ChartGroupBy {
  Day = 'Day',
  Month = 'Month',
  Year = 'Year',
}

export interface ChartMessage {
  message: string;
  type: ChartMessageTypes;
}

export interface ChartInterface {
  type: ChartTypes;
  numberFormat: NumberFormatInterface;
  export: () => any;
}

export class Chart {
  public type: ChartTypes;
  public messages: ChartMessage[] = [];
  public numberFormat: NumberFormatInterface;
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

  setNumberFormat(numberFormat: NumberFormatInterface) {
    this.numberFormat = numberFormat;
    return this;
  }

  formatValue(value: number): string | number {
    return NumberFormatter.format(value, this.numberFormat);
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
