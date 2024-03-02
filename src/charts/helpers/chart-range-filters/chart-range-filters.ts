import {ChartRanges} from "../chart-range-calculator/chart-range-calculator";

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
      value: 'year',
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
      value: 'year',
      name: 'Ano'
    },
    {
      value: 'month',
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
      value: 'year',
      name: 'Ano'
    },
    {
      value: 'month',
      name: 'Mês'
    },
    {
      value: 'day',
      name: 'Dia'
    }
  ]
}

export const rangeInputFilters: RangeFilterInterface[] = [
  {
    value: ChartRanges.Range7,
    name: 'Range7',
    fields: [FIELD_DATE_START, FIELD_DATE_END]
  },
  {
    value: ChartRanges.Range15,
    name: 'Range15',
    fields: [FIELD_DATE_START, FIELD_DATE_END]
  },
  {
    value: ChartRanges.Range30,
    name: 'Range30',
    fields: [FIELD_DATE_START, FIELD_DATE_END]
  },
  {
    value: ChartRanges.Range60,
    name: 'Range60',
    fields: [FIELD_DATE_START, FIELD_DATE_END, GROUP_BY_YMD]
  },
  {
    value: ChartRanges.Range180,
    name: 'Range180',
    fields: [FIELD_DATE_START, FIELD_DATE_END, GROUP_BY_YMD]
  },
  {
    value: ChartRanges.RangeP1M,
    name: 'RangeP1M',
    fields: [FIELD_DATE_START, FIELD_DATE_END]
  },
  {
    value: ChartRanges.RangeP3M,
    name: 'RangeP3M',
    fields: [FIELD_DATE_START, FIELD_DATE_END, GROUP_BY_YMD]
  },
  {
    value: ChartRanges.RangeP6M,
    name: 'RangeP6M',
    fields: [FIELD_DATE_START, FIELD_DATE_END, GROUP_BY_YMD]
  },
  {
    value: ChartRanges.RangeP12M,
    name: 'RangeP12M',
    fields: [FIELD_DATE_START, FIELD_DATE_END, GROUP_BY_YMD]
  },
  {
    value: ChartRanges.Range365,
    name: 'Range365',
    fields: [FIELD_DATE_START, FIELD_DATE_END, GROUP_BY_YMD]
  },
  {
    value: ChartRanges.RangeTODAY,
    name: 'RangeTODAY',
    fields: [FIELD_DATE_START, FIELD_DATE_END]
  },
  {
    value: ChartRanges.RangeMTD,
    name: 'RangeMTD',
    fields: [FIELD_DATE_START, FIELD_DATE_END]
  },
  {
    value: ChartRanges.RangeYTD,
    name: 'RangeYTD',
    fields: [FIELD_DATE_START, FIELD_DATE_END, GROUP_BY_YMD]
  },
  {
    value: ChartRanges.RangeCustom,
    name: 'RangeCustom',
    fields: [FIELD_DATE_START, FIELD_DATE_END, GROUP_BY_YMD]
  },
  {
    value: ChartRanges.RangeFULL,
    name: 'RangeFULL',
    fields: [FIELD_DATE_START, FIELD_DATE_END, GROUP_BY_YMD]
  },
]
