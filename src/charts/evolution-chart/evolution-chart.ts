import {
  Chart,
  ChartConstructPropsInterface,
  ChartDirections,
  ChartExportInterface,
  ChartGroupBy,
  ChartInterface,
  ChartTypes
} from "../chart/chart";
import {generateTimeUnitsBetweenDates, TimeUnitsBetweenDates} from "../helpers/generate-time-units/generate-time-units";
import {ChartException} from "../chart/chart-exception";

export interface EvolutionChartInterface {
  groupBy: ChartGroupBy
  direction: ChartDirections
}

interface EvolutionChartConstructInterface extends ChartConstructPropsInterface {
  groupBy: ChartGroupBy
  direction: ChartDirections
  xAxisFormat?: string
}

export interface EvolutionChartExportInterface extends ChartExportInterface {
  groupBy: ChartGroupBy,
  xAxisValues: string[]
  direction: ChartDirections
  series: EvolutionChartSerie[],
}

export enum EvolutionChartSerieTypes {
  Bar = 'Bar',
  Line = 'Line',
  Area = 'Area'
}

export interface EvolutionChartAddSerie {
  name: string
  color: string
  type: EvolutionChartSerieTypes
  values: {
    value: number
    xLabel: any
  }[]

}

export interface EvolutionChartSerie {
  name: string
  color: string
  type: EvolutionChartSerieTypes
  values: {
    value: number
    xLabel: any
    valueFormatted: number | string
  }[]
}

export class EvolutionChart extends Chart implements EvolutionChartInterface, ChartInterface<EvolutionChartExportInterface> {
  public series: EvolutionChartSerie[]
  public direction: ChartDirections
  public groupBy: ChartGroupBy
  public xAxisValues: TimeUnitsBetweenDates[]

  constructor(chartProps: EvolutionChartConstructInterface) {
    super(chartProps);
    this.type = ChartTypes.Evolution
    this.direction = chartProps.direction
    this.groupBy = chartProps.groupBy
    this.setXAxisValues(generateTimeUnitsBetweenDates({
      end: this.range.actualDateEnd,
      start: this.range.actualDateStart,
      groupBy: chartProps.groupBy,
      format: chartProps?.xAxisFormat
    }))
  }

  setXAxisValues(values: TimeUnitsBetweenDates[]) {
    this.xAxisValues = values
    return this
  }

  addSerie(serie: EvolutionChartAddSerie) {

    if (!this.xAxisValues) {
      throw new ChartException('You must have xAxisValues before adding a serie')
    }

    const data: EvolutionChartSerie = {
      name: serie.name,
      color: serie.color,
      type: serie.type,
      values: serie.values.map(serieValue => {
        // Search in xAxisValues if all values exists
        if (!this.xAxisValues.find(item => item.label === serieValue.xLabel)) {
          throw new ChartException(`Serie label '${serieValue.xLabel}' not found in xAxisValues`)
        }
        return {
          value: serieValue.value,
          xLabel: serieValue.xLabel,
          valueFormatted: this.formatValue(serieValue.value),
        }
      })
    }

    if (this.series?.length) {
      this.series.push(data)
    } else {
      this.series = [data]
    }
    return this
  }

  addSeries(series: EvolutionChartAddSerie[]) {
    for (const serie of series) {
      this.addSerie(serie)
    }
    return this
  }

  export(): EvolutionChartExportInterface {
    return this.prepareExport<EvolutionChartExportInterface>({
      direction: this.direction,
      series: this.series,
      groupBy: this.groupBy,
      xAxisValues: this.xAxisValues.map(xAxisValue => xAxisValue.label)
    })
  }
}
