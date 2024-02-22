import {chartConstructPropsDTO} from "../chart/chart-dto";
import {MetricChart, MetricChartExportInterface} from "./metric-chart";


export const metricChartDTO = (data: MetricChartExportInterface): MetricChart => {

  const chart = new MetricChart({
    ...chartConstructPropsDTO(data),
    direction: data.direction,
    ratioNumberFormat: data.ratioNumberFormat,
  })

  chart.setValue(data.data)

  return chart
}
