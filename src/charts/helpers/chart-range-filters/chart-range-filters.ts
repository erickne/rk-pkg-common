import {ChartRanges} from "../chart-range-calculator/chart-range-calculator";
import {ChartGroupBy} from "../../chart";

interface FieldInterface {
  field: string
  name: string
  type: 'date' | 'select'
  options?: {
    value: string
    name: string
  }[]
}

export interface RangeFilterInterface {
  value: string
  name: string
  fields: FieldInterface[]
}

const FIELD_DATE_START: FieldInterface = {
  field: 'actualDateStart',
  name: 'Data Início',
  type: 'date'
}
const FIELD_DATE_END: FieldInterface = {
  field: 'actualDateEnd',
  name: 'Data Fim',
  type: 'date'
}
const GROUP_BY_Y: FieldInterface = {
  field: 'groupBy',
  name: 'Agrupar Por',
  type: 'select',
  options: [
    {
      value: ChartGroupBy.Year,
      name: 'Ano'
    }
  ]
}
const GROUP_BY_YM: FieldInterface = {
  field: 'groupBy',
  name: 'Agrupar Por',
  type: 'select',
  options: [
    {
      value: ChartGroupBy.Year,
      name: 'Ano'
    },
    {
      value: ChartGroupBy.Month,
      name: 'Mês'
    }
  ]
}
const GROUP_BY_YMD: FieldInterface = {
  field: 'groupBy',
  name: 'Agrupar Por',
  type: 'select',
  options: [
    {
      value: ChartGroupBy.Year,
      name: 'Ano'
    },
    {
      value: ChartGroupBy.Month,
      name: 'Mês'
    },
    {
      value: ChartGroupBy.Day,
      name: 'Dia'
    }
  ]
}

export const chartRangeFilters: RangeFilterInterface[] = [
  {
    value: ChartRanges.Range7,
    name: 'Últimos 7 dias',
    fields: []
  },
  {
    value: ChartRanges.Range15,
    name: 'Últimos 15 dias',
    fields: []
  },
  {
    value: ChartRanges.Range30,
    name: 'Últimos 30 dias',
    fields: []
  },
  {
    value: ChartRanges.Range60,
    name: 'Últimos 60 dias',
    fields: [GROUP_BY_YMD]
  },
  {
    value: ChartRanges.Range180,
    name: 'Últimos 180 dias',
    fields: [GROUP_BY_YMD]
  },
  {
    value: ChartRanges.RangeP1M,
    name: 'Mês Atual',
    fields: []
  },
  {
    value: ChartRanges.RangeP3M,
    name: 'Últimos 3 meses',
    fields: [GROUP_BY_YMD]
  },
  {
    value: ChartRanges.RangeP6M,
    name: 'Últimos 6 meses',
    fields: [GROUP_BY_YMD]
  },
  {
    value: ChartRanges.RangeP12M,
    name: 'Últimos 12 meses',
    fields: [GROUP_BY_YMD]
  },
  {
    value: ChartRanges.Range365,
    name: 'Últimos 365 dias',
    fields: [GROUP_BY_YMD]
  },
  {
    value: ChartRanges.RangeTODAY,
    name: 'Hoje',
    fields: []
  },
  {
    value: ChartRanges.RangeMTD,
    name: 'Mês até a data (MTD)',
    fields: []
  },
  {
    value: ChartRanges.RangeYTD,
    name: 'Ano até a data (YTD)',
    fields: [GROUP_BY_YMD]
  },
  {
    value: ChartRanges.RangeCustom,
    name: 'Período customizado',
    fields: [FIELD_DATE_START, FIELD_DATE_END, GROUP_BY_YMD]
  },
  {
    value: ChartRanges.RangeFULL,
    name: 'Todo o período',
    fields: [GROUP_BY_YM]
  },
]
