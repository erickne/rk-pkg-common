import {
  Chart,
  ChartConstructPropsInterface,
  ChartDirections,
  ChartExportInterface,
  ChartGroupBy,
  ChartInterface,
  ChartTypes,
} from '../chart/chart';
import {
  generateTimeUnitsBetweenDates,
  TimeUnitsBetweenDates,
} from '../helpers/generate-time-units/generate-time-units';
import {ChartException} from '../chart/chart-exception';
import {chartConstructPropsDTO} from '../chart/chart-dto';

const log = require('debug')('rk-common:evolution-chart');

export interface EvolutionChartInterface {
  groupBy: ChartGroupBy;
  direction: ChartDirections;
}

export interface EvolutionChartConstructInterface extends ChartConstructPropsInterface {
  groupBy: ChartGroupBy;
  direction: ChartDirections;
  xAxisFormat?: string;
}

export interface EvolutionChartExportInterface extends ChartExportInterface {
  groupBy: ChartGroupBy;
  xAxisValues: string[];
  direction: ChartDirections;
  series: EvolutionChartSerie[];
}

export enum EvolutionChartSerieTypes {
  Bar = 'Bar',
  Line = 'Line',
  Area = 'Area',
}

export interface EvolutionChartAddSerie {
  name: string;
  color: string;
  colorOpacity?: number;
  strokeDash?: number;
  strokeWidth?: number;
  strokeCurve?: strokeCurve;
  makerSize?: number;
  type: EvolutionChartSerieTypes;
  values: {
    value: number;
    xLabel: any;
  }[];
}

export type strokeCurve = 'smooth' | 'straight' | 'stepline' | 'linestep' | 'monotoneCubic';

export interface EvolutionChartSerie {
  name: string;
  color: string;
  strokeWidth?: number;
  strokeCurve?: strokeCurve;
  colorOpacity?: number;
  makerSize?: number;
  strokeDash?: number;
  type: EvolutionChartSerieTypes;
  values: {
    value: number;
    xLabel: any;
    valueFormatted: number | string;
  }[];
}

export class EvolutionChart extends Chart implements EvolutionChartInterface, ChartInterface {
  public series: EvolutionChartSerie[];
  public direction: ChartDirections;
  public groupBy: ChartGroupBy;
  public xAxisValues: TimeUnitsBetweenDates[];
  public xAxisFormat: string;

  constructor(chartProps: EvolutionChartConstructInterface) {
    super(chartProps);
    this.type = ChartTypes.Evolution;
    this.direction = chartProps.direction;
    this.groupBy = chartProps.groupBy;

    let xAxisFormat = chartProps?.xAxisFormat
    if (!xAxisFormat) {
      switch (chartProps.groupBy) {
        case ChartGroupBy.Month:
          xAxisFormat = 'MM/YY'
          break
        case ChartGroupBy.Day:
          xAxisFormat = 'DD/MM/YY'
          break
        case ChartGroupBy.Year:
          xAxisFormat = 'YYYY'
          break
      }
    }
    this.xAxisFormat = xAxisFormat

    this.setXAxisValues(
      generateTimeUnitsBetweenDates({
        end: this.range.actualDateEnd,
        start: this.range.actualDateStart,
        groupBy: chartProps.groupBy,
        format: xAxisFormat,
      }),
    );
  }

  static parse(data: EvolutionChartExportInterface): EvolutionChart {
    const chart = new EvolutionChart({
      ...chartConstructPropsDTO(data),
      direction: data.direction,
      groupBy: data.groupBy,
    });

    for (const serie of data.series) {
      chart.addSerie(serie);
    }

    return chart;
  }

  setXAxisValues(values: TimeUnitsBetweenDates[]) {
    this.xAxisValues = values;
    return this;
  }

  addSerie(serie: EvolutionChartAddSerie) {
    if (!serie?.name) return this;

    if (!this.xAxisValues) {
      throw new ChartException('You must have xAxisValues before adding a serie');
    }

    let defaultDateFormat = ''
    switch (this.groupBy) {
      case ChartGroupBy.Month:
        defaultDateFormat = 'YYYY-MM'
        break
      case ChartGroupBy.Day:
        defaultDateFormat = 'YYYY-MM-DD'
        break
      case ChartGroupBy.Year:
        defaultDateFormat = 'YYYY'
        break
    }

    if (serie?.values?.length) {

      for (const values of serie.values) {
        // const exist = this.xAxisValues.find((xAxisValue) => xAxisValue.label === values.xLabel);
        const exist = this.xAxisValues.find((xAxisValue) => xAxisValue.date.format(defaultDateFormat) === values.xLabel);
        if (!exist) {
          log(`Serie label ${values.xLabel} not found in xAxisValues`, {
            end: this.range.actualDateEnd,
            start: this.range.actualDateStart,
            groupBy: this.groupBy,
            xAxisFormat: this.xAxisFormat,
            xAxisValues: this.xAxisValues,
            values,
          })
          throw new ChartException(`Serie label '${values.xLabel}' not found in xAxisValues`);
        }
      }
    }

    const values = this.xAxisValues.map((xAxisValue) => {
      const value = serie?.values?.find((serieValue) => serieValue.xLabel === xAxisValue.date.format(defaultDateFormat));

      return {
        value: +value?.value || 0,
        xLabel: xAxisValue.label,
        valueFormatted: this.formatValue(value?.value || 0),
      };
    });

    const data: EvolutionChartSerie = {
      name: serie.name,
      color: serie.color,
      strokeWidth: serie?.strokeWidth ?? 2,
      strokeCurve: serie?.strokeCurve ?? 'smooth',
      strokeDash: serie?.strokeDash ?? 0,
      makerSize: serie?.makerSize ?? 0,
      colorOpacity: serie?.colorOpacity ?? 0.8,
      type: serie.type,
      values,
    };

    if (this.series?.length) {
      this.series.push(data);
    } else {
      this.series = [data];
    }
    return this;
  }

  addSeries(series: EvolutionChartAddSerie[]) {
    for (const serie of series) {
      this.addSerie(serie);
    }
    return this;
  }

  export(): EvolutionChartExportInterface {
    return this.prepareExport<EvolutionChartExportInterface>({
      direction: this.direction,
      series: this.series,
      groupBy: this.groupBy,
      xAxisValues: this.xAxisValues.map((xAxisValue) => xAxisValue.label),
    });
  }
}
