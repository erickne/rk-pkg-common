import {ChartDirections, ChartTypes} from "../chart/chart";
import {chartConstructPropsMock, chartNumberFormatMock} from "../chart/chart.mock";
import {MetricChart} from "./metric-chart";

const makeSut = () => {
  return new MetricChart({
    ...chartConstructPropsMock(),
    direction: ChartDirections.Up,
    ratioNumberFormat: chartNumberFormatMock()
  });
}


describe('MetricChart', () => {

  test('should instantiate MetricChart with ChartConstructInterface object', () => {

    const sut = makeSut()
    expect(sut).toBeInstanceOf(MetricChart);
    expect(sut.type).toBe(ChartTypes.Metric);
  });

  test('should set value, comparison, and color properties of the instance', () => {

    const sut = makeSut()
    const value = 50;
    const comparisonValue = 100;
    const color = 'blue';
    sut.setValue({value, comparisonValue, color});
    expect(sut.value).toBe(value);
    expect(sut.comparisonValue).toBe(comparisonValue);
    expect(sut.ratio).toBe(0.5);
    expect(sut.color).toBe(color);
  });

  test('should return 0 if not comparison value is provided', () => {

    const sut = makeSut()
    const value = 50;
    sut.setValue({value});
    expect(sut.value).toBe(value);
    expect(sut.comparisonValue).toBe(undefined);
    expect(sut.ratio).toBe(0);
  });


});
